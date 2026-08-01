# Authentication Backend Architecture

This document outlines the internal backend mechanisms implemented in `server.ts` to support the Supabase Auth proxy strategy.

## 1. HTTP-Only Cookie Strategy
To prevent Cross-Site Scripting (XSS) attacks from stealing JWTs out of `localStorage`, the Express backend acts as an authentication proxy. 

Upon successful login via `POST /api/auth/login`, the backend utilizes the `@supabase/supabase-js` SDK to authenticate the user and receives an Access Token and a Refresh Token. The backend then drops these tokens into the client's browser using `cookie-parser`:
- `sb-access-token`
- `sb-refresh-token`

These cookies are strictly configured:
```typescript
{
  httpOnly: true,  // JavaScript cannot read this cookie
  secure: process.env.NODE_ENV === 'production', // Transmitted only over HTTPS
  sameSite: 'strict', // Prevents Cross-Site Request Forgery (CSRF) via cross-origin sending
  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
}
```

## 2. API Endpoints

### `POST /api/auth/login`
1. Validates `email` and `password`.
2. Proxies credentials to `supabase.auth.signInWithPassword`.
3. If failed: Inserts a `FAILED` status into `public.login_history`.
4. If success: 
   - Inserts a `SUCCESS` status into `public.login_history`.
   - Idempotently creates a `public.users` mapping row via `upsert`.
   - Sends the HTTP-Only cookies to the client.

### `POST /api/auth/refresh`
Extracts `sb-refresh-token` from the incoming cookie and issues a `supabase.auth.refreshSession()` call to securely rotate the access and refresh tokens. Delivers the new tokens back to the client as updated cookies.

### `POST /api/auth/logout`
Destroys the session securely on Supabase (`supabase.auth.signOut`) and flushes both cookies from the browser via `res.clearCookie()`.

### `GET /api/auth/me`
A protected endpoint demonstrating the RBAC middleware. It returns the active `req.user` object if the cookie is valid.

## 3. Middleware

### `verifyAuth`
Extracts `sb-access-token` from the cookie and validates the signature natively using `supabase.auth.getUser()`. If valid, attaches the user metadata to `req.user` for downstream controllers. If invalid, returns `401 Unauthorized`.

### `requireAdmin` & `requireConsultant`
RBAC specific middleware designed to sit *after* `verifyAuth`. These validate the user's role before allowing the execution of restricted API handlers.
