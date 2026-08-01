# Authentication & Authorization Architecture

This document defines the production-grade authentication and Role-Based Access Control (RBAC) architecture for the Ecopoly Consultant Platform, adhering to strict zero-trust security principles.

---

## 1. Database Relationships

The system isolates the Authentication Identity (`users`) from the Business Profile (`consultants`, `admins`).

```mermaid
erDiagram
    users ||--o| consultants : "1:1 profile"
    users ||--o{ user_roles : "has"
    roles ||--o{ user_roles : "assigned to"
    roles ||--o{ permissions : "grants"
    users ||--o{ sessions : "active logins"
    users ||--o{ login_history : "audit log"
    users ||--o{ password_reset_tokens : "resets"
    users ||--o{ email_verification_tokens : "verifies"

    users {
        uuid id PK
        varchar email UK
        varchar password_hash
        boolean email_verified
        boolean is_locked
        int failed_login_attempts
        timestamp locked_until
    }
    
    roles {
        int id PK
        varchar name "Super Admin, Admin, Consultant"
    }
```

---

## 2. Authentication Flow
Authentication determines **who** the user is.
1. User submits `email` and `password`.
2. Backend queries the `users` table. If `is_locked` is true and `locked_until` is in the future, return `423 Locked`.
3. Backend compares the password against `password_hash` using **bcrypt**.
4. If successful, resets `failed_login_attempts`. If failed, increments the counter (triggering lockout at 5).
5. On success, backend issues a short-lived **JWT Access Token** (15m) and a cryptographically secure **Refresh Token** (7d), initiating a secure session.

## 3. Authorization Flow (RBAC)
Authorization determines **what** the user can do.
1. The Express router passes requests through the `verifyAuth` middleware.
2. The middleware extracts the user's UUID and `Roles` from the decrypted JWT payload.
3. The next middleware, `requireRole(['Super Admin', 'Admin'])`, checks the extracted roles against the route requirements.
4. If the user lacks the role, it returns `403 Forbidden` and terminates the request.
5. If authorized, the payload proceeds to the API controller.

## 4. Login Flow & Session Management
- **Tokens**: Tokens are delivered via **HTTP-only, Secure, SameSite=Strict cookies**. This renders XSS (Cross-Site Scripting) token theft impossible because JavaScript cannot read the cookies.
- **Audit**: Upon login, a record is inserted into `login_history` capturing `ip_address`, `user_agent`, and `status` (Success/Failed).
- **Session Tracking**: The Refresh Token is hashed and stored in the `sessions` table, allowing administrators to remotely revoke access to specific devices.
- **Remember Me**: Checking "Remember Me" extends the Refresh Token validity from 24 hours to 30 days.

## 5. Password Reset Flow
1. User requests a reset at `/api/auth/forgot-password`.
2. Backend generates a high-entropy cryptographically secure string (e.g., via `crypto.randomBytes`).
3. A hash of this token is stored in `password_reset_tokens` (valid for 1 hour).
4. The raw token is emailed via a secure link.
5. User clicks the link, inputs a new password. The backend verifies the token, hashes the new password, drops all active `sessions` (forcing logout on all devices), and deletes the reset token.

## 6. Token Refresh Flow (Refresh Token Rotation)
To mitigate stolen refresh tokens:
1. When the 15m Access Token expires, the frontend silently calls `/api/auth/refresh`.
2. The backend reads the HTTP-only Refresh cookie and looks it up in the `sessions` table.
3. **Rotation**: The backend deletes the old refresh token and issues a completely new Access/Refresh token pair. 
4. **Theft Detection**: If an attacker steals a refresh token and uses it, the real user's next attempt will fail (since the token was rotated). The backend detects this reused token, immediately invalidates the entire session family, and alerts the user of a potential breach.

## 7. Logout Flow
1. Client sends a `POST /api/auth/logout` request.
2. Backend deletes the corresponding row in the `sessions` table, rendering the refresh token permanently dead.
3. Backend sends `Set-Cookie` headers with immediate expiration dates to flush the HTTP-only cookies from the user's browser.

## 8. Middleware Order
Express routes must be protected in the following strict waterfall order:
1. `rateLimiter`: Halts brute-force and DDoS attacks before database execution.
2. `csrfProtection`: Validates the Anti-CSRF token passed in headers against the cookie.
3. `verifyAuth`: Validates the JWT signature and expiration.
4. `requireRole`: Validates RBAC permissions.
5. `Route Handler`: Executes business logic.

## 9. Security Architecture
- **Password Policy**: Minimum 12 characters, requiring uppercase, lowercase, numbers, and special symbols. Verified on backend during `/register` and `/reset`.
- **Hashing**: `bcrypt` with a cost factor of 12.
- **CSRF Protection**: Because we use HTTP-only cookies for JWTs, CSRF attacks are possible. A secondary `X-CSRF-Token` header pattern will be strictly enforced on all `POST/PUT/DELETE` requests.
- **Rate Limiting**: IP-based rate limiting (e.g., max 5 requests per minute on `/login`).

## 10. Folder Structure

The authentication module will be strictly decoupled into:

```text
src/
├── api/
│   └── auth/
│       ├── auth.controller.ts
│       ├── auth.routes.ts
│       └── auth.validation.ts
├── middleware/
│   ├── auth.middleware.ts       # verifyAuth, requireRole
│   ├── rateLimit.middleware.ts
│   └── csrf.middleware.ts
├── lib/
│   └── security/
│       ├── jwt.ts               # Token signing/verifying
│       ├── password.ts          # bcrypt wrappers
│       └── session.ts           # DB session management
database/
└── migrations/
    └── 0002_create_auth_schema.sql
```
