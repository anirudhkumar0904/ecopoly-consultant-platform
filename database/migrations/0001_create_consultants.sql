-- ==========================================
-- 0001: Create Consultants Table and Types
-- ==========================================

-- 1. Create Extensions
-- Ensures pgcrypto is available for generating secure keys (gen_random_uuid).
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Create Custom ENUM Types
-- Using an anonymous DO block ensures idempotency since Postgres lacks 'CREATE TYPE IF NOT EXISTS' for ENUMs.
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'consultant_status') THEN
        CREATE TYPE consultant_status AS ENUM ('Pending', 'Accepted', 'Suspended', 'Terminated');
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'learning_status') THEN
        CREATE TYPE learning_status AS ENUM ('Not Started', 'In Progress', 'Completed');
    END IF;
END $$;

-- 3. Create Consultants Table
CREATE TABLE IF NOT EXISTS consultants (
    -- Primary Key: Secure UUID v4 via pgcrypto
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Business IDs & References (Unique indexes handled below)
    display_id VARCHAR(50) NOT NULL,       -- Auto-generated CRM ID e.g., ECO-NZC-2026-000001
    appointment_id VARCHAR(50) NOT NULL,   -- e.g., APT-20260720-000001
    kit_number VARCHAR(50),                -- Assigned only after acceptance
    
    -- Personal details (Validation checks added, uniqueness handled via partial indexes below)
    name VARCHAR(255) NOT NULL CHECK (char_length(TRIM(name)) > 0),
    email VARCHAR(255) NOT NULL CHECK (email ~* '^[A-Za-z0-9._+%-]+@[A-Za-z0-9.-]+[.][A-Za-z]+$'),
    mobile VARCHAR(50) NOT NULL CHECK (mobile ~ '^\+?[0-9\s\-()]{7,20}$'),
    profession VARCHAR(255),
    
    -- Geographical Info
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    
    -- Status & Progress Tracking
    status consultant_status DEFAULT 'Pending' NOT NULL,
    learning_status learning_status DEFAULT 'Not Started' NOT NULL,
    
    -- Constraints
    learning_progress_percentage SMALLINT DEFAULT 0 CHECK (learning_progress_percentage >= 0 AND learning_progress_percentage <= 100),
    
    -- Acceptance Artifacts (Auditing)
    digital_signature VARCHAR(255),
    ip_address INET,
    browser VARCHAR(255),
    device VARCHAR(255),
    location VARCHAR(255),
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    accepted_at TIMESTAMP WITH TIME ZONE,
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- 4. Create Indexes
-- Using IF NOT EXISTS for idempotency.

-- Unique Business Identifiers
CREATE UNIQUE INDEX IF NOT EXISTS idx_consultants_display_id ON consultants(display_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_consultants_appointment_id ON consultants(appointment_id);

-- Partial Unique Indexes for soft-deletes
-- These allow re-registration of the same email/mobile/kit if the previous record was soft-deleted.
CREATE UNIQUE INDEX IF NOT EXISTS idx_consultants_kit_number ON consultants(kit_number) WHERE deleted_at IS NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_consultants_email ON consultants(email) WHERE deleted_at IS NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_consultants_mobile ON consultants(mobile) WHERE deleted_at IS NULL;

-- Sorting and Filtering Indexes
CREATE INDEX IF NOT EXISTS idx_consultants_created_at_desc ON consultants(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_consultants_status ON consultants(status);
CREATE INDEX IF NOT EXISTS idx_consultants_learning_status ON consultants(learning_status);

-- 5. Trigger for updated_at
-- This function automatically updates the 'updated_at' column whenever a row is modified.
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = CURRENT_TIMESTAMP;
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- We drop the trigger if it exists to ensure idempotency, then recreate it.
DROP TRIGGER IF EXISTS trg_consultants_updated_at ON consultants;

CREATE TRIGGER trg_consultants_updated_at
BEFORE UPDATE ON consultants
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
