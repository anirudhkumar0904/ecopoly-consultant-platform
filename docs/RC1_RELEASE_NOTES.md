# Release Candidate 1 (RC1) Release Notes

## Version: v0.3.0-rc1

Welcome to Release Candidate 1 of the Ecopoly Net Zero Consultant Platform. This release finalizes the transition of core authentication and consultant onboarding workflows to a robust PostgreSQL (Supabase) architecture.

## Features Completed

### Authentication
- Fully integrated **Supabase Auth** for identity management.
- Replaced monolithic JWT and local session handling with secure, HTTP-only cookie-based session proxying.
- Implemented robust Role-Based Access Control (RBAC) supporting `Super Admin`, `Admin`, and `Consultant` roles via custom Express middleware (`requireAuth`, `requireAdmin`, `requireConsultant`).
- Developed comprehensive React `AuthProvider` and `ProtectedRoute` abstractions to synchronize the frontend with the backend securely.

### Consultant Onboarding
- Revamped the consultant registration and acceptance workflow.
- **Dynamic Artifact Generation**: Leveraged `@react-pdf/renderer` and `qrcode` to generate Official Appointment Letters and Consultant QR Codes dynamically on the backend, bypassing frontend client-side spoofing.
- **Supabase Storage Integration**: Generated artifacts are now securely pushed to Supabase `documents` storage bucket, replacing in-memory mocks.
- **Secure Invitations**: Created a dedicated `consultant_invitations` table to securely manage invitation links, complete with token expiry limits, usage locks, and real-time status updates.
- Captured digital signatures and automated IP/Browser audit trails during the digital acceptance process.

## Security Improvements
- **Resolved Race Conditions**: Addressed a critical concurrency flaw by migrating the `ECO-NZC-2026-XXXXXX` ID generation from a row-count approach to an atomic, database-native PostgreSQL sequence (`consultant_seq`).
- **Token Hardening**: Hardened the API surface to reject expired or re-used tokens natively at the backend level.
- **Session Hardening**: Enforced `httpOnly`, `secure`, and `sameSite` properties on all session cookies to mitigate XSS and CSRF attacks.

## Database Migrations
The database schema has been evolved precisely. The following migrations are included and active in RC1:
- `0001_create_consultants.sql` - Establishes the foundational consultants schema, enums, and timestamp triggers.
- `0002_create_auth_schema.sql` - Maps Supabase `auth.users` to the application data, establishing login history logs.
- `0003_create_invitations.sql` - Defines the `consultant_invitations` table, separating security tokens from standard consultant data.
- `0004_create_consultant_sequences.sql` - Implements the atomic PostgreSQL sequence `consultant_seq` for concurrent-safe ID generation.

## Known Limitations
- Email dispatch (e.g., SES, Resend) is currently mocked out via `console.log`. The integration point is established but actual provider SDK setup is deferred to the next sprint.
- Storage bucketing currently falls back to local file mocks silently if the `documents` bucket does not exist or API keys are missing in the local environment.
- The CRM Wallet and Task engines have not yet been migrated to Supabase and are still operating on the local compatibility mock layer.

## Future Roadmap
- **RC2**: Full migration of the CRM Module, Wallet Engine, and Projects/Tasks Dispatcher to the Supabase PostgreSQL layer.
- **RC3**: Complete removal of the `consultantsStore` in-memory mock fallback logic.
- **Production**: Integration of the selected email provider for production notification dispatch.
