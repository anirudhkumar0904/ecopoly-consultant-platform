# Supabase Integration Setup

This document outlines the steps taken to prepare the Ecopoly Net Zero Consultant Maintenance System for a migration to Supabase, in accordance with the requested zero-downtime, no-UI-change approach.

## 1. Package Installation
- **Action**: Installed `@supabase/supabase-js`.
- **Reason**: This is the official JavaScript client for interacting with the Supabase REST and Realtime APIs. It provides seamless TypeScript support and simplifies authentication and database queries.

## 2. Environment Variables
- **Action**: Appended the following keys to both `.env` and `.env.example`:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY`
- **Reason**: 
  - The `VITE_` prefix allows Vite to securely bundle these variables for frontend usage (e.g., if we query Supabase directly from React components in the future).
  - The `SUPABASE_SERVICE_ROLE_KEY` is meant exclusively for the `server.ts` backend to bypass Row-Level Security (RLS) for administrative tasks. It is kept without the `VITE_` prefix so it is not accidentally exposed to the client.

## 3. Database Types Definition
- **Action**: Created `src/types/supabase.ts`.
- **Reason**: Supabase provides strong typing by generating TypeScript interfaces matching your exact database schema. For now, a foundational `Database` interface was manually crafted containing the preliminary `consultants` table based on our earlier architectural review. As the actual database is built, this file can be auto-generated via the Supabase CLI (`supabase gen types`).

## 4. Supabase Client Initialization
- **Action**: Created `src/lib/supabase.ts`.
- **Reason**: This file exports a singleton `supabase` client instance. It uses the `VITE_` environment variables to initialize the connection and attaches the `Database` types from `src/types/supabase.ts`. This ensures that wherever we import `supabase` in our application, we get autocomplete and type-checking against our database schema.

## 5. Preservation of Existing APIs
- **Action**: The UI components, the `server.ts` routes, and the in-memory `mockData.ts` remain completely untouched. 
- **Reason**: Following the instruction to *not* migrate any endpoints yet, the application continues to run on the localized in-memory arrays. The Supabase client is securely established and available, meaning developers can now begin migrating individual endpoints (e.g., switching `fetchConsultants()` to use `supabase.from('consultants').select('*')`) iteratively without breaking the current system.
