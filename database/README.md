# Database Migration & Development Guide

This directory holds the infrastructure for the Ecopoly Consultant Platform PostgreSQL database, managed via the Supabase CLI.

## Folder Structure

- `migrations/`: Contains sequential SQL files that define schema changes (tables, indexes, RLS policies).
- `schema/`: Contains the current snapshot of the schema (often generated automatically or kept for reference).
- `seeds/`: Contains SQL or TypeScript scripts used to populate the local/staging databases with dummy or initial production data.

## Migration Naming Convention

All migrations must follow the Supabase CLI standard, prefixed with a UTC timestamp and a descriptive snake_case suffix. 
**Format**: `YYYYMMDDHHMMSS_description.sql`
**Example**: `20260801120000_create_consultants_table.sql`

*Do not create these manually. Use the Supabase CLI to generate the timestamped template:*
```bash
npx supabase migration new create_consultants_table
```

## Local Development Workflow

To run a full local Supabase stack (PostgreSQL, GoTrue for Auth, Realtime, Storage):

1. **Start the local database**:
   ```bash
   npx supabase start
   ```
   *This requires Docker to be running on your machine.*

2. **Apply migrations**:
   The `start` command automatically applies migrations. If you create a new migration while it is running, apply it using:
   ```bash
   npx supabase db reset
   ```
   *(Note: Reset will wipe local data and re-apply all migrations and seeds)*

3. **Generate TypeScript Types**:
   After making schema changes, always update the frontend types:
   ```bash
   npx supabase gen types typescript --local > src/types/supabase.ts
   ```

## Production Workflow

Production migrations are handled via CI/CD (e.g., GitHub Actions) or pushed directly using the CLI:

1. **Link your project**:
   ```bash
   npx supabase link --project-ref <your-project-id>
   ```
2. **Push migrations**:
   ```bash
   npx supabase db push
   ```
   *Note: Never manually alter the production database schema through the Supabase Dashboard UI. Always write a migration file and push it, ensuring the schema remains strictly version-controlled.*
