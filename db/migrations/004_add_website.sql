-- 004: the contact form asks for an optional company website instead of a company name.
-- The company column stays for older rows; new rows leave it empty (NULL).
ALTER TABLE contact_submissions
  ADD COLUMN website text CHECK (website IS NULL OR char_length(website) BETWEEN 1 AND 200);

COMMENT ON COLUMN contact_submissions.website IS 'Company website the visitor gave, as typed (optional)';
