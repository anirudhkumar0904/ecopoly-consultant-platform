# Consultant Onboarding Workflow Implementation

## Overview
This document details the architectural updates and implementation of the complete consultant onboarding journey, aligning with the decisions to use Supabase Storage, a dedicated `consultant_invitations` table, and `@react-pdf/renderer` for artifact generation.

## Architectural Decisions Implemented

1. **Dedicated Invitations Table**
   - We created `database/migrations/0003_create_invitations.sql` which defines the `consultant_invitations` table.
   - This table decouples the security token and expiration logic from the core `consultants` table, providing a clean audit trail.
   - The token is *NOT* stored in the `consultants` table anymore. Instead, the backend joins against `consultant_invitations`.

2. **Supabase Storage Integration**
   - The onboarding process generates Appointment Letter PDFs and QR codes dynamically.
   - Instead of storing blobs in the database, these are uploaded to Supabase Storage (`documents/appointments/` and `documents/qrcodes/`).
   - The URLs are stored in the `consultant_invitations` table for retrieval.

3. **PDF Generation via @react-pdf/renderer**
   - We replaced the planned PDFKit implementation with `@react-pdf/renderer` (server-side stream rendering) per requirements. 
   - A helper `generateAppointmentPDF` dynamically generates the appointment letter during registration.

4. **Extensible Email Dispatch**
   - Email dispatch is modeled using a logging placeholder (`console.log('[EMAIL DISPATCH] ...')`). 
   - The logic is positioned appropriately in `server.ts` so that SES, Resend, or SendGrid can be plugged in later without altering the core onboarding sequence.

5. **API Preservation & Routing Updates**
   - Exising APIs (`/api/consultants/register`, `/api/consultants/token/:token`, `/api/consultants/accept`) were preserved and retrofitted to read from/write to Supabase securely.
   - In the frontend, React Router was extended with `/register` and `/consultant/accept/:token` routes.
   - On successful acceptance, the portal redirects to `/login` after a brief success message, guiding the consultant smoothly to authenticate via the newly minted account.

## Workflow Status
- **Registration**: Complete. Creates DB entry, Storage assets, and Invitation token.
- **Acceptance Portal**: Complete. Verifies token, collects digital signature, captures IP/browser audit info, and securely finalizes the consultant status.
- **Post-Acceptance Redirect**: Complete. Directs users to login.
