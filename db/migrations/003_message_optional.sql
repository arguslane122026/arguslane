-- 003: the contact form no longer asks for a message, so new rows leave it empty (NULL).
-- Older rows keep theirs; the length check still applies whenever a message is present.
ALTER TABLE contact_submissions ALTER COLUMN message DROP NOT NULL;
