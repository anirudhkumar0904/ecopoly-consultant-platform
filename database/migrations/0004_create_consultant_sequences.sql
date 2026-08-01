-- ==========================================
-- 0004: Create Consultant Sequences for Atomic ID Generation
-- ==========================================

-- 1. Create a sequence for consultant numbers
CREATE SEQUENCE IF NOT EXISTS consultant_seq START 1;

-- 2. Create RPC function to get the next sequence value
CREATE OR REPLACE FUNCTION get_next_consultant_sequence()
RETURNS int
LANGUAGE sql
AS $$
  SELECT nextval('consultant_seq')::int;
$$;
