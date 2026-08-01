-- ==========================================
-- 0001: Seed Initial Consultants
-- ==========================================
-- This script safely injects the legacy mock data into the Supabase 'consultants' table.
-- It leverages ON CONFLICT to ensure idempotency. Re-running the script will NOT create duplicates.

INSERT INTO consultants (
    display_id, 
    appointment_id, 
    kit_number, 
    name, 
    email, 
    mobile, 
    profession, 
    address, 
    city, 
    state, 
    country, 
    status, 
    learning_status, 
    learning_progress_percentage, 
    digital_signature, 
    ip_address, 
    browser, 
    device, 
    location, 
    created_at, 
    accepted_at
) VALUES 
-- 1. Dr. Rajesh Sharma
(
    'ECO-NZC-2026-000001', 
    'APT-20260720-000001', 
    '000001', 
    'Dr. Rajesh Sharma', 
    'rajesh.sharma@example.com', 
    '+919876543210', 
    'Environmental Engineer', 
    '104 Green Park Main', 
    'New Delhi', 
    'Delhi', 
    'India', 
    'Accepted', 
    'In Progress', 
    65, 
    'Rajesh Sharma (OTP Verified)', 
    '103.21.124.52', 
    'Chrome 126.0 (macOS)', 
    'MacBook Pro', 
    'New Delhi, DL, India', 
    '2026-07-20T09:30:00.000Z', 
    '2026-07-20T10:15:22.000Z'
),
-- 2. Priya Verma
(
    'ECO-NZC-2026-000002', 
    'APT-20260722-000002', 
    '000002', 
    'Priya Verma', 
    'priya.verma@example.com', 
    '+919811223344', 
    'Sustainability Advisor', 
    '52 Bandra Kurla Complex', 
    'Mumbai', 
    'Maharashtra', 
    'India', 
    'Accepted', 
    'Completed', 
    100, 
    'Priya Verma (OTP Verified)', 
    '49.207.180.12', 
    'Safari 17.4 (iOS)', 
    'iPhone 15 Pro', 
    'Mumbai, MH, India', 
    '2026-07-22T11:00:00.000Z', 
    '2026-07-22T11:45:10.000Z'
),
-- 3. Anand K. Kulkarni
(
    'ECO-NZC-2026-000003', 
    'APT-20260726-000003', 
    NULL, 
    'Anand K. Kulkarni', 
    'anand.kulkarni@example.com', 
    '+919988776655', 
    'Energy Auditor', 
    '22 Electronic City Phase 1', 
    'Bengaluru', 
    'Karnataka', 
    'India', 
    'Pending', 
    'Not Started', 
    0, 
    NULL, 
    NULL, 
    NULL, 
    NULL, 
    NULL, 
    '2026-07-26T14:20:00.000Z', 
    NULL
)
ON CONFLICT (display_id) DO NOTHING;
