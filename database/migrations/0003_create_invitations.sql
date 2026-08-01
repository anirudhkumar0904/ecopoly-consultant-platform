-- ==========================================
-- 0003: Create Consultant Invitations Table
-- ==========================================

-- 1. Create Status Enum
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'invitation_status') THEN
        CREATE TYPE invitation_status AS ENUM ('pending', 'accepted', 'expired', 'revoked');
    END IF;
END $$;

-- 2. Create Table
CREATE TABLE IF NOT EXISTS consultant_invitations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    consultant_id VARCHAR(50) NOT NULL REFERENCES consultants(display_id) ON DELETE CASCADE,
    token VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    accepted_at TIMESTAMP WITH TIME ZONE,
    status invitation_status DEFAULT 'pending' NOT NULL,
    appointment_pdf_url TEXT,
    qr_code_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 3. Create Indexes
CREATE INDEX IF NOT EXISTS idx_consultant_invitations_token ON consultant_invitations(token);
CREATE INDEX IF NOT EXISTS idx_consultant_invitations_consultant_id ON consultant_invitations(consultant_id);

-- 4. Trigger for updated_at
CREATE TRIGGER trg_consultant_invitations_updated_at
BEFORE UPDATE ON consultant_invitations
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
