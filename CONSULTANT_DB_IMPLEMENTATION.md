# Consultant Database Migration Implementation

This document details the transition of the Consultant module backend (`GET /api/consultants` and `POST /api/consultants/register`) from the monolithic in-memory array to Supabase PostgreSQL, while adhering to strict zero-downtime and zero-frontend-refactor policies.

## 1. Migration Strategy

- **Module Bound**: ONLY the core consultant registration and listing endpoints were touched. The Wallet, CRM, Projects, Tasks, Products, and Notifications systems remain fully insulated on the legacy in-memory system.
- **Dual-Write Interoperability**: To ensure unmigrated endpoints (like `POST /api/consultants/accept`) do not break for newly registered users, the `/register` endpoint implements a **Dual-Write Pattern**. It securely inserts the SQL row into Supabase, and upon success, synchronizes the exact JSON payload back into the legacy `consultantsStore` array.
- **Frontend Compatibility**: The SQL query in `/api/consultants` utilizes `.map()` to instantly transform the flat relational PostgreSQL structure (e.g., `learning_progress_percentage`) back into the nested/camelCase TypeScript interfaces the React frontend expects (`learningProgressPercentage`).

## 2. API Endpoint Changes

### `GET /api/consultants`
- **Replaced**: `res.json({ consultants: consultantsStore })`
- **Implemented**: `await supabase.from('consultants').select('*').order('created_at', { ascending: false });`
- **Error Handling**: Native `500` HTTP responses introduced to cleanly report Supabase connection failures to the client, preventing silent hanging.

### `POST /api/consultants/register`
- **Duplicate Validation**: The legacy `.find()` loop was replaced by a native SQL constraints check using `.eq('email', email).is('deleted_at', null)`. If a duplicate is found, it properly returns the identical legacy `400` error message without touching the database.
- **Insertion**: A `.insert()` call handles the Postgres transaction. It catches standard `23505` constraint errors natively.
- **Idempotent Identifiers**: `consultantId` (display_id) and `appointmentId` are securely generated and pushed to SQL, while `token` generation remains entirely in-memory for the unmigrated Acceptance endpoints.

## 3. Unresolved Blockers
Because Docker is unavailable on this system, the physical database migration (`npx supabase start` & `db reset`) could not be executed locally. The code is written and staged for deployment. To test this locally, Docker must be installed, or the environment variables must be mapped to a live hosted Supabase instance.

## 4. Next Steps
Once a live database is active, running a standard `npm run dev` will immediately connect the two rewritten endpoints to PostgreSQL, completing Phase 1 of the Consultant module database transition.
