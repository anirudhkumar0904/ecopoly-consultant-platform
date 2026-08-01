# SQL Review: `0001_create_consultants.sql`

This document provides an architectural review of the design decisions made in the foundational `consultants` migration script.

## Design Decisions Explained

1. **UUID Primary Keys (`id UUID DEFAULT uuid_generate_v4()`)**: 
   - Instead of standard integers, UUIDs are highly secure against enumeration attacks (guessing the total user count or scraping APIs via `/api/consultant/123`).
2. **Distinct Display IDs (`display_id VARCHAR`)**:
   - The business logic expects an auto-generated, human-readable ID (`ECO-NZC-2026-000001`). This is separated from the database PK to ensure business requirements do not clash with relational database integrity.
3. **Idempotency Practices**:
   - PostgreSQL lacks a native `CREATE TYPE IF NOT EXISTS` syntax. This was solved using an anonymous `DO $$` block to query `pg_type` before creation.
   - All table and index creations leverage `IF NOT EXISTS`.
   - The `updated_at` trigger explicitly invokes `DROP TRIGGER IF EXISTS` before creation to allow the script to be run multiple times safely.
4. **Strict Constraints**:
   - `learning_progress_percentage` utilizes a PostgreSQL `CHECK` constraint ensuring the value never drops below 0 or exceeds 100, enforcing data purity directly at the database layer.

---

## Architectural Review

### 1. Scalability
- **Excellent**: Utilizing `UUID v4` ensures that if Ecopoly ever needs to scale into distributed database systems (like Citus or CockroachDB) or synchronize data across multiple regional servers, primary key collisions are mathematically impossible.
- The separation of CRM identifiers (`display_id`) from system identifiers (`id`) ensures that if Ecopoly rebrands their ID naming conventions in 2027, the underlying relational foreign keys (in Tasks, Orders, Wallets) will remain unaffected.

### 2. Indexing
- **Optimized**: 
  - Standard unique indexes were applied to the `display_id` for fast $O(1)$ lookups during user logins or URL routing.
  - **Partial Unique Indexes** were applied to `email` and `mobile` (`WHERE deleted_at IS NULL`). This is a critical design choice. It prevents two *active* consultants from having the same email, but allows a consultant whose account was previously soft-deleted to re-register with the same email without violating database uniqueness constraints.

### 3. Security
- **Data Types**: Enforcing IP tracking directly via the Postgres `INET` data type prevents malformed strings and allows network-based queries natively in the database (e.g., checking if multiple consultants are logging in from the same subnet).
- **Strong Typing**: Using ENUMs (`consultant_status`, `learning_status`) blocks any SQL injection or application-level bugs from inserting malformed statuses like "Pnednig" or "Complete".

### 4. Maintainability
- **Automated Timestamps**: The inclusion of `update_updated_at_column()` using standard PL/pgSQL triggers ensures that the `updated_at` column is universally accurate. The Express backend will never need to manually include `updated_at: new Date()` in its UPDATE queries, preventing human error.
- **Soft Deletes**: Implementing `deleted_at TIMESTAMP` instead of a simple boolean allows the Ecopoly admin team to know exactly *when* an account was terminated, satisfying compliance and audit requirements without destroying financial wallet histories.
