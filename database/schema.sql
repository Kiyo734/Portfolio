-- database/schema.sql
-- Source of truth for PostgreSQL database schema

CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable Row-Level Security (RLS) on the table (standard Supabase security practice)
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Note: RLS is enabled by default on new Supabase tables.
-- Without this policy, inserts using the anon client key are blocked with Postgres error 42501.
-- This policy allows anyone to submit the contact form (insert data).
CREATE POLICY "Allow public insert on messages"
ON messages
FOR INSERT
TO anon
WITH CHECK (true);
