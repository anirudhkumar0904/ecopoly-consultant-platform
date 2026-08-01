# Authentication Decision Matrix

As the Principal Solution Architect, I have evaluated the authentication strategy for the Ecopoly Consultant Platform, specifically analyzing **Option A: Custom JWT Authentication** versus **Option B: Supabase Authentication**.

Given the existing adoption of Supabase PostgreSQL for this project, the integration points heavily favor a unified ecosystem.

## 1. Comparison Matrix

| Criteria | Option A: Custom JWT | Option B: Supabase Auth | Winner |
| :--- | :--- | :--- | :--- |
| **1. Security** | High, but requires manual implementation of CSRF, rotation, and lockout. Prone to human error. | **Extremely High**. Built on GoTrue. Audited, SOC2 compliant, native rotation, lockout, and rate-limiting. | **Option B** |
| **2. Scalability** | Requires managing session stores (Redis/PostgreSQL) and scaling token generation independently. | **Native**. Scales automatically with the Supabase infrastructure. Stateless JWTs out of the box. | **Option B** |
| **3. Maintainability** | **Low**. Requires maintaining auth middleware, bcrypt hashing, email verification flows, and token logic. | **High**. Zero maintenance of auth infrastructure. Handled as a managed service. | **Option B** |
| **4. Development Effort**| Weeks of work to build secure reset flows, 2FA, email templates, and session invalidation. | **Hours**. SDK provides `signIn`, `signUp`, `resetPassword` out of the box. | **Option B** |
| **5. Long-term Cost** | High engineering cost (maintenance, bug fixing, security audits). | **Low**. Included generously in Supabase tiers, drastically reducing engineering overhead. | **Option B** |
| **6. Deployment Complexity**| High. Must securely pass JWT secrets, configure Redis, and manage email SMTP servers. | **Low**. Managed zero-config SMTP, automatic key generation, and seamless edge deployment. | **Option B** |
| **7. Integration with PostgreSQL**| Requires manual mapping between isolated Express JWTs and the database context. | **Native**. Auth state directly ties into PostgreSQL schemas (triggers, functions). | **Option B** |
| **8. Integration with Row Level Security**| **Poor**. Express must proxy all requests or pass complex claims into SQL. | **Native & Perfect**. Uses `auth.uid()` natively in Postgres, making RLS trivially easy to implement. | **Option B** |
| **9. Future OAuth Support** | Extremely complex to build Google/Microsoft OAuth flows manually. | **Native**. 1-click toggles for Google, Microsoft, Apple, GitHub, etc. | **Option B** |
| **10. Enterprise Readiness**| Requires building SAML/SSO from scratch. | **Native**. Enterprise SSO, SAML 2.0, and MFA available immediately. | **Option B** |

## 2. Recommendation

**I unequivocally recommend Option B: Supabase Authentication.**

Building a custom authentication system when already utilizing the Supabase ecosystem is an anti-pattern. Supabase Auth natively binds to PostgreSQL, unlocking Row Level Security (RLS). It eliminates the need to build and secure complex workflows (password resets, magic links, email verification) while future-proofing the application for Enterprise SSO and OAuth.

---

## 3. Redesigned Supabase Authentication Architecture

Because we are utilizing an Express backend in front of the database, the architecture is designed to securely bridge the Supabase Auth tokens through our existing API layer, while leveraging PostgreSQL's native capabilities.

### Database Relationships
Instead of building `users`, `password_reset_tokens`, and `sessions`, we offload identity to the restricted `auth` schema managed by Supabase.

```mermaid
erDiagram
    auth_users ||--o| public_consultants : "1:1 References auth.uid()"
    auth_users ||--o{ public_user_roles : "has"
    public_roles ||--o{ public_user_roles : "assigned to"

    auth_users {
        uuid id PK "Supabase Managed"
        varchar email "Supabase Managed"
        varchar encrypted_password "Supabase Managed"
        timestamp last_sign_in_at "Supabase Managed"
    }
    
    public_consultants {
        uuid id PK "FK to auth.users.id"
        varchar display_id
        varchar name
    }
```

### Authentication Flow (Express + Supabase)
1. **Client Request**: Frontend sends credentials to `POST /api/auth/login`.
2. **Backend Proxy**: Express uses `@supabase/supabase-js` to call `supabase.auth.signInWithPassword({ email, password })`.
3. **Token Management**: Supabase returns an Access Token and Refresh Token.
4. **Cookie Delivery**: Express attaches these tokens to the frontend using **HTTP-only, Secure** cookies to prevent XSS.

### Authorization Flow (RBAC & RLS)
We implement defense-in-depth across two layers:
1. **API Layer (Express Middleware)**:
   - `verifyAuth` middleware extracts the JWT from the HTTP-only cookie.
   - It calls `supabase.auth.getUser(token)` to validate authenticity.
   - It looks up the user's roles from `public.user_roles` and enforces endpoint rules (e.g., `requireRole('Admin')`).
2. **Database Layer (RLS)**:
   - When Express queries Supabase, it passes the Access Token to the Supabase client.
   - PostgreSQL natively enforces Row Level Security: `CREATE POLICY ... USING (auth.uid() = id);` ensuring a consultant can NEVER fetch another consultant's wallet, even if the Express API has a vulnerability.

### Simplified Flows
- **Password Reset**: Express calls `supabase.auth.resetPasswordForEmail()`. Supabase handles the high-entropy token generation and dispatches the email.
- **Session Management**: Supabase automatically handles refresh token rotation, revocation, and brute-force lockouts. Express simply updates its cookies when Supabase issues new tokens.
- **Audit Logging**: Handled natively by Supabase's `auth.audit_log_entries` table.

### Folder Structure (Redesigned)
```text
src/
├── api/
│   └── auth/
│       ├── auth.controller.ts   # Wraps Supabase auth methods
│       └── auth.routes.ts
├── middleware/
│   └── auth.middleware.ts       # Verifies Supabase JWTs
database/
└── migrations/
    └── 0002_create_auth_roles.sql # Only handles RBAC, not identity
```
