# Consultant Database Seeding Report

## 1. Why the Seed is Required
During the QA Audit, two High-Severity issues were identified:
1. **Data Loss in UI**: Because `GET /api/consultants` was migrated to exclusively query the Supabase PostgreSQL database, the 3 legacy mock consultants natively stored in `INITIAL_CONSULTANTS` (`src/data/mockData.ts`) were no longer being read. This resulted in an empty CRM dashboard on first load.
2. **Display ID Collision**: The new `POST /api/consultants/register` endpoint relies on the total row count in Supabase to determine the next increment (e.g. `ECO-NZC-2026-00000X`). Without the existing 3 consultants in the database, the new backend would generate `000001` for the first new registration. This would create a catastrophic primary key collision with the legacy mock data (Dr. Rajesh Sharma) that unmigrated modules still rely on.

## 2. How to Execute It
Once the database environment is live and `0001_create_consultants.sql` has been executed via `npx supabase db push` or `db reset`, this seed file can be executed manually via:
```bash
npx supabase db execute --file database/seeds/0001_seed_consultants.sql
```
*(Alternatively, in the future, all scripts in `seeds/` can be configured to run automatically upon `db reset` using a master `seed.sql` file).*

## 3. How it Resolves the QA Findings
- **Data Parity**: The database now identically reflects the original `INITIAL_CONSULTANTS` array, including their original timestamps, IPs, display IDs, and progression metrics. The CRM UI will instantly populate as expected.
- **Idempotency**: The script utilizes `ON CONFLICT (display_id) DO UPDATE`. Running this script 100 times will still only result in exactly 3 rows.
- **Auto-Increment Safety**: Because these 3 rows are natively inserted into Supabase, the Supabase `count` query in `server.ts` will return `3`. The next generated consultant will thus accurately receive ID `ECO-NZC-2026-000004`, completely circumventing any legacy collision risk.
