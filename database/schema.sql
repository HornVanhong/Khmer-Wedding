-- Initial logical schema for Khmer Wedding MVP.
-- Use Flyway migrations in the Spring Boot backend before production.

CREATE TABLE app_user (
  id UUID PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  display_name VARCHAR(160) NOT NULL,
  preferred_locale VARCHAR(5) NOT NULL DEFAULT 'km',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE wedding (
  id UUID PRIMARY KEY,
  owner_id UUID NOT NULL REFERENCES app_user(id),
  slug VARCHAR(120) UNIQUE,
  groom_name VARCHAR(160) NOT NULL,
  bride_name VARCHAR(160) NOT NULL,
  title VARCHAR(240),
  story TEXT,
  locale VARCHAR(5) NOT NULL DEFAULT 'km',
  template_key VARCHAR(80) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'DRAFT'
    CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  event_date TIMESTAMPTZ,
  venue_name VARCHAR(240),
  venue_address TEXT,
  map_url TEXT,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE wedding_event (
  id UUID PRIMARY KEY,
  wedding_id UUID NOT NULL REFERENCES wedding(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  starts_at TIMESTAMPTZ NOT NULL,
  venue_name VARCHAR(240),
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE wedding_photo (
  id UUID PRIMARY KEY,
  wedding_id UUID NOT NULL REFERENCES wedding(id) ON DELETE CASCADE,
  storage_key TEXT NOT NULL,
  alt_text VARCHAR(240),
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE rsvp (
  id UUID PRIMARY KEY,
  wedding_id UUID NOT NULL REFERENCES wedding(id) ON DELETE CASCADE,
  guest_name VARCHAR(160) NOT NULL,
  contact VARCHAR(120),
  attendance_status VARCHAR(20) NOT NULL
    CHECK (attendance_status IN ('ATTENDING', 'NOT_ATTENDING', 'MAYBE')),
  party_size INT NOT NULL DEFAULT 1 CHECK (party_size BETWEEN 1 AND 20),
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_wedding_owner ON wedding(owner_id);
CREATE INDEX idx_wedding_public_slug ON wedding(slug) WHERE status = 'PUBLISHED';
CREATE INDEX idx_rsvp_wedding ON rsvp(wedding_id);
