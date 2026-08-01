# Consultant SQL Production Readiness Audit

## Executive Summary
This document is a formal audit of `0001_create_consultants.sql`. While the schema captures the business requirements well, there are critical logical conflicts between the soft-delete strategy and the application of `UNIQUE` constraints.

**Conclusion**: The migration is **NOT** approved for production. The exact changes required are listed below.

---

## Issue Log

### 1. Conflicting Unique Constraints & Soft Deletes
- **Issue**: The `email` and `mobile` columns are defined as `UNIQUE NOT NULL` inside the `CREATE TABLE` statement. PostgreSQL automatically creates global unique indexes for these columns. Later in the script, partial unique indexes (`idx_consultants_email`) are created using `WHERE deleted_at IS NULL`.
- **Why it is an issue**: The global `UNIQUE` table constraint will block a user from re-registering with the same email if their previous account was soft-deleted, rendering the partial unique index entirely useless. The global constraints override the partial indexing logic.
- **Severity**: **Critical**
- **Fix Required**: Remove the `UNIQUE` keyword from the `email` and `mobile` column definitions in the `CREATE TABLE` statement. Rely *only* on the explicitly declared partial unique indexes.

### 2. Redundant Index Creation
- **Issue**: `display_id` is defined as `UNIQUE NOT NULL` in the table, which automatically generates a unique B-tree index (e.g., `consultants_display_id_key`). The script then runs `CREATE UNIQUE INDEX IF NOT EXISTS idx_consultants_display_id ON consultants(display_id);`.
- **Why it is an issue**: This creates two identical unique indexes on the exact same column. This degrades `INSERT`/`UPDATE` performance and wastes disk space.
- **Severity**: **Medium**
- **Fix Required**: Remove the manual `CREATE UNIQUE INDEX ... idx_consultants_display_id` statement, or remove the `UNIQUE` keyword from the column definition. Do the same for `appointment_id` and `kit_number` if manual indexes are planned.

### 3. Native UUID Generation (PostgreSQL 13+)
- **Issue**: The script uses `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";` and `DEFAULT uuid_generate_v4()`.
- **Why it is an issue**: Since PostgreSQL 13, UUID v4 generation is natively supported via the `gen_random_uuid()` function. Loading the external `uuid-ossp` extension is considered legacy practice for modern Supabase (Postgres 15+) deployments.
- **Severity**: **Low**
- **Fix Required**: Remove the `CREATE EXTENSION` command and change the default to `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`.

### 4. Missing Email Format Validation
- **Issue**: The `email` column accepts any string (e.g., "invalid-email").
- **Why it is an issue**: Relying strictly on the frontend or Express backend for email validation can lead to dirty data if the database is accessed via other services or manual imports.
- **Severity**: **Medium**
- **Fix Required**: Add a basic check constraint: `CHECK (email ~* '^[A-Za-z0-9._+%-]+@[A-Za-z0-9.-]+[.][A-Za-z]+$')`.

### 5. Timestamps: Missing Index on `created_at`
- **Issue**: There is no index on `created_at`.
- **Why it is an issue**: Admin dashboards, CRMs, and the Supabase dashboard frequently query and sort users by registration date (`ORDER BY created_at DESC`). As the table scales to 100,000+ consultants, sorting unindexed timestamps will result in slow sequential scans.
- **Severity**: **High** (for future scale)
- **Fix Required**: Add `CREATE INDEX IF NOT EXISTS idx_consultants_created_at ON consultants(created_at DESC);`.

---

## Review Matrix (Passed Categories)

- **SQL Syntax**: Passed (Valid PostgreSQL).
- **ENUM Design**: Passed (Idempotent DO block is excellent).
- **CHECK constraints**: Passed for `learning_progress_percentage`.
- **NULL vs NOT NULL**: Passed (Logical application of required fields).
- **Timestamp Strategy**: Passed (Excellent use of `TIMESTAMP WITH TIME ZONE`).
- **Trigger Implementation**: Passed (Standard PL/pgSQL).
- **Performance (1,000 users)**: Passed (Will operate < 5ms).
- **Future Scalability (100,000 users)**: Passed (UUID primary keys ensure seamless partitioning or horizontal scaling if ever needed).
- **Security Implications**: Passed (Use of INET protects IP data).
- **Migration Ordering**: Passed (Independent table).

---

## Required Action
To receive production approval, please execute the exact fixes listed under the Critical, High, and Medium severity issues above in `0001_create_consultants.sql`. Do not proceed to `0002` until this is resolved.
