-- 002: first and last name instead of one full-name field, and a phone number with its country.
-- New columns allow NULL so rows saved before this migration stay valid; the API requires them.
ALTER TABLE contact_submissions
  ADD COLUMN first_name    text CHECK (char_length(first_name) BETWEEN 1 AND 100),
  ADD COLUMN last_name     text CHECK (char_length(last_name) BETWEEN 1 AND 100),
  ADD COLUMN phone         text CHECK (phone ~ '^\+[1-9][0-9]{6,14}$'),
  ADD COLUMN phone_country text CHECK (phone_country ~ '^[A-Z]{2}$');

COMMENT ON COLUMN contact_submissions.full_name     IS 'First and last name together. Rows saved before migration 002 only have this.';
COMMENT ON COLUMN contact_submissions.phone         IS 'International (E.164) format, for example +919876543210.';
COMMENT ON COLUMN contact_submissions.phone_country IS 'Two-letter country code of the phone number, for example IN.';
