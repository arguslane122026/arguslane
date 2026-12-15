-- 001: contact form submissions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TYPE submission_status AS ENUM ('new', 'contacted', 'qualified', 'closed', 'spam');

CREATE TABLE contact_submissions (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- What the visitor typed in the form
  full_name       text        NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 200),
  work_email      text        NOT NULL CHECK (char_length(work_email) <= 320
                                              AND work_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  company         text                 CHECK (char_length(company) <= 200),
  message         text        NOT NULL CHECK (char_length(message) BETWEEN 1 AND 5000),

  -- Consent, for when the privacy policy is live
  consent_given   boolean     NOT NULL DEFAULT false,
  privacy_version text,

  -- Context, for follow-up and abuse protection
  source_page     text,
  utm_source      text,
  utm_medium      text,
  utm_campaign    text,
  ip_hash         text,
  user_agent      text,

  -- Internal tracking
  status          submission_status NOT NULL DEFAULT 'new',
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX contact_submissions_created_at_idx ON contact_submissions (created_at DESC);
CREATE INDEX contact_submissions_status_idx     ON contact_submissions (status);
CREATE INDEX contact_submissions_email_idx      ON contact_submissions (lower(work_email));
CREATE INDEX contact_submissions_ip_recent_idx  ON contact_submissions (ip_hash, created_at);

-- Keep updated_at current on every change
CREATE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER contact_submissions_updated_at
  BEFORE UPDATE ON contact_submissions
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
