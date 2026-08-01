# Authentication Database Schema

This document details the Supabase Authentication extension schema implemented in `0002_create_auth_schema.sql`.

## 1. Identity Provisioning Strategy
In accordance with the Supabase Auth architecture:
- **`auth.users`** (Supabase Managed): Handles all core identity, including emails, passwords (bcrypt hashes), email verification tracking, and brute force lockout mechanics. We do NOT replicate these fields.
- **`public.users`** (Application Controlled): An extension table that strictly references `auth.users.id`. This is our gateway between the managed authentication layer and our custom business logic (e.g., Consultants).

## 2. Table Definitions

### `public.users`
The core application user profile.
- **`id`**: UUID. Primary Key. Foreign Key explicitly referencing `auth.users(id) ON DELETE CASCADE`.
- **`consultant_id`**: UUID. Unique Foreign Key referencing `public.consultants(id) ON DELETE SET NULL`. This ensures a strictly 1-to-1 mapping between a user's authentication identity and their business profile.

### `public.login_history`
An audit trail ensuring compliance and security tracking.
- **`user_id`**: UUID. Foreign Key referencing `public.users(id)`.
- **`ip_address`**: INET. Captures network origin.
- **`user_agent`**: TEXT. Captures device/browser fingerprint.
- **`status`**: VARCHAR. Records 'SUCCESS' or 'FAILED' attempts.

### `public.user_preferences`
Isolates UI configuration from the core identity.
- **`user_id`**: UUID. Primary Key referencing `public.users(id)`.
- **`theme`**: VARCHAR. Enforced to `light`, `dark`, or `system`.
- **`email_notifications`**: BOOLEAN.

## 3. Row Level Security (RLS)
Security is pushed directly down to the Postgres execution layer. Because `public.users(id)` natively mirrors `auth.uid()`, RLS policies are trivially enforced:
- **Privacy Enforcement**: `USING (auth.uid() = id)`
- **Audit Immutability**: Users can `SELECT` and `INSERT` into `login_history`, but `UPDATE` and `DELETE` policies are entirely omitted, rendering the audit log immutable to end-users even if they obtain a valid JWT.

## 4. Zero-Trust Access
By linking `public.users` -> `public.consultants`, we can now easily apply RLS to the `consultants` table in future iterations using `EXISTS` subqueries, completely locking down data access based on authentication state, without requiring any Express middleware modifications.
