/*
  # Create Email Waitlist Table

  ## Purpose
  Stores email addresses submitted via the "Get Early Access" form on the Coming Soon landing page.

  ## New Tables
  - `email_waitlist`
    - `id` (uuid, primary key) - Unique identifier
    - `email` (text, unique, not null) - Subscriber's email address
    - `created_at` (timestamptz) - Submission timestamp

  ## Security
  - RLS enabled on `email_waitlist`
  - Anonymous users can INSERT their own email (public form submission)
  - No SELECT policy for public — emails are private/admin-only
*/

CREATE TABLE IF NOT EXISTS email_waitlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE email_waitlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit their email"
  ON email_waitlist
  FOR INSERT
  TO anon
  WITH CHECK (email IS NOT NULL AND email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');
