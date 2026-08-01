# Consultant Database Migration - QA Audit Report

## Audit Scope
- Branch: `consultant-db-migration`
- Modules: `server.ts`, Supabase Integration, SQL Migration `0001_create_consultants.sql`

## 1. Migration Execution & API Compatibility

### Pass / Fail Matrix
- [x] **GET /api/consultants**: Passes. Properly retrieves from Supabase and transforms snake_case to camelCase mapping.
- [x] **POST /api/consultants/register**: Passes. Correctly inserts into PostgreSQL and handles auto-generation.
- [x] **Duplicate Email Handling**: Passes. Native PostgreSQL `23505` constraint violation seamlessly replaces the legacy `.find()` loop, triggering the expected `400` response.
- [x] **ID & Token Generation**: Passes. `display_id` and `appointment_id` generated accurately.
- [x] **Dual-Write Strategy**: Passes. SQL rows are properly unshifted into the legacy array to support downstream endpoints.
- [x] **TODO Markers**: Passes. Clear `TODO(Migration)` comments flag the compatibility layer.
- [x] **Environment Variables**: Passes. Safe fallback structure utilizing `process.env`.
- [x] **Error Handling**: Passes. Clean 500 blocks prevent silent failure upon DB timeout.

---

## 2. Issues Discovered

### Issue 1: Mock Data Loss on `GET /api/consultants`
- **Severity**: High
- **Impact**: The `consultantsStore` is pre-populated with `INITIAL_CONSULTANTS` (3 mock users). Because `GET /api/consultants` now queries Supabase exclusively, and Supabase is currently empty, the frontend will show 0 consultants. The mock data is effectively severed from the UI.
- **Recommendation**: Write a Supabase seed script (`database/seeds/0001_seed_consultants.sql`) to inject `INITIAL_CONSULTANTS` into the database upon initialization, guaranteeing visual parity.

### Issue 2: Display ID Collision
- **Severity**: High
- **Impact**: The `/register` endpoint counts Supabase rows to generate the next `display_id` (e.g., `ECO-NZC-2026-000001`). If the database is empty, the first inserted row gets `000001`. However, this ID already belongs to the mock user Rajesh Sharma inside the `INITIAL_CONSULTANTS` array, which the rest of the application uses. This causes primary key collisions in legacy endpoints.
- **Recommendation**: Implementing the seed script mentioned in Issue 1 will solve this, as `supabaseCount` will naturally start at 3.

### Issue 3: Dual-Write Atomicity
- **Severity**: Low
- **Impact**: The insertion into Supabase and the unshift into `consultantsStore` are sequential. If the Node.js thread crashes milliseconds after the Supabase insert but before the array unshift, the backend becomes desynced from the database until restarted. 
- **Recommendation**: Acceptable risk for a temporary transition state. No immediate action required, as the array will be fully deprecated once all modules are migrated.

### Issue 4: Missing Database Indexes on Foreign Keys (Future)
- **Severity**: Medium
- **Impact**: `consultants` is entirely standalone right now, but when Projects and Tasks are migrated, they will reference `consultants.id`.
- **Recommendation**: Ensure upcoming migrations (`0002_create_projects.sql`) define explicit indexing on foreign keys referencing the consultant UUID to prevent full table scans during JOIN operations.

---

## 3. QA Conclusion
The backend logic is syntactically sound and correctly bridges the monolithic express server to modern relational storage. However, before merging to `dev` or `main`, **a seed file MUST be generated** to prevent the UI from wiping all existing mock data and creating ID generation collisions.
