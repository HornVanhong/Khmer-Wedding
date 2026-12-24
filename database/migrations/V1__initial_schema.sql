CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  display_name VARCHAR(160) NOT NULL,
  preferred_locale VARCHAR(5) NOT NULL DEFAULT 'km' CHECK (preferred_locale IN ('km','en')),
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','DISABLED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(40) NOT NULL UNIQUE
);

CREATE TABLE user_roles (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, role_id)
);

CREATE TABLE templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_key VARCHAR(80) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  category VARCHAR(30) NOT NULL CHECK (category IN ('LUXURY','KHMER_TRADITIONAL','MODERN_MINIMAL')),
  preview_image_key TEXT,
  supported_locales JSONB NOT NULL DEFAULT '["km","en"]'::jsonb,
  default_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE weddings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES users(id),
  template_id UUID REFERENCES templates(id),
  slug VARCHAR(80) UNIQUE,
  groom_name VARCHAR(160) NOT NULL,
  bride_name VARCHAR(160) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'DRAFT'
    CHECK (status IN ('DRAFT','PUBLISHED','UNPUBLISHED','ARCHIVED')),
  locale VARCHAR(5) NOT NULL DEFAULT 'km' CHECK (locale IN ('km','en')),
  rsvp_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  rsvp_mode VARCHAR(20) NOT NULL DEFAULT 'OPEN'
    CHECK (rsvp_mode IN ('OPEN','INVITED_ONLY')),
  allow_rsvp_update BOOLEAN NOT NULL DEFAULT TRUE,
  max_party_size SMALLINT NOT NULL DEFAULT 5 CHECK (max_party_size BETWEEN 1 AND 20),
  event_date TIMESTAMPTZ,
  draft_version BIGINT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE wedding_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  member_role VARCHAR(20) NOT NULL CHECK (member_role IN ('OWNER','EDITOR','VIEWER')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (wedding_id, user_id)
);

CREATE TABLE wedding_contents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  section_key VARCHAR(80) NOT NULL,
  locale VARCHAR(5) NOT NULL CHECK (locale IN ('km','en')),
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (wedding_id, section_key, locale)
);

CREATE TABLE wedding_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ,
  venue_name VARCHAR(240),
  venue_address TEXT,
  map_url TEXT,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  uploaded_by UUID NOT NULL REFERENCES users(id),
  storage_key TEXT NOT NULL UNIQUE,
  mime_type VARCHAR(100) NOT NULL,
  file_size_bytes BIGINT NOT NULL CHECK (file_size_bytes > 0),
  width INT,
  height INT,
  status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
    CHECK (status IN ('PENDING','READY','REJECTED','DELETED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE wedding_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  media_asset_id UUID NOT NULL REFERENCES media_assets(id),
  alt_text VARCHAR(240),
  sort_order INT NOT NULL DEFAULT 0,
  is_cover BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE guests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  full_name VARCHAR(160) NOT NULL,
  phone VARCHAR(40),
  email VARCHAR(255),
  group_name VARCHAR(120),
  invitation_token_hash VARCHAR(255),
  token_expires_at TIMESTAMPTZ,
  token_revoked_at TIMESTAMPTZ,
  invitation_sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  guest_id UUID REFERENCES guests(id) ON DELETE SET NULL,
  guest_name VARCHAR(160) NOT NULL,
  contact VARCHAR(120),
  attendance_status VARCHAR(20) NOT NULL
    CHECK (attendance_status IN ('ATTENDING','NOT_ATTENDING','MAYBE')),
  party_size SMALLINT NOT NULL DEFAULT 1 CHECK (party_size BETWEEN 1 AND 20),
  note TEXT,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX uq_rsvp_guest_per_wedding
  ON rsvps(wedding_id, guest_id) WHERE guest_id IS NOT NULL;

CREATE TABLE wedding_publications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES weddings(id) ON DELETE CASCADE,
  publication_version BIGINT NOT NULL,
  snapshot JSONB NOT NULL,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE (wedding_id, publication_version)
);

CREATE UNIQUE INDEX uq_active_publication_per_wedding
  ON wedding_publications(wedding_id) WHERE is_active = TRUE;

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  wedding_id UUID REFERENCES weddings(id) ON DELETE SET NULL,
  action VARCHAR(100) NOT NULL,
  target_type VARCHAR(80),
  target_id UUID,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_weddings_owner ON weddings(owner_id);
CREATE INDEX idx_weddings_public_slug ON weddings(slug) WHERE status = 'PUBLISHED';
CREATE INDEX idx_events_wedding_sort ON wedding_events(wedding_id, sort_order);
CREATE INDEX idx_guests_wedding ON guests(wedding_id);
CREATE INDEX idx_rsvps_wedding_status ON rsvps(wedding_id, attendance_status);
CREATE INDEX idx_publications_wedding ON wedding_publications(wedding_id, published_at DESC);

INSERT INTO roles(name) VALUES ('USER'), ('ADMIN') ON CONFLICT DO NOTHING;

INSERT INTO templates(template_key, name, category) VALUES
('luxury-champagne', 'Luxury Champagne', 'LUXURY'),
('khmer-classic', 'Khmer Classic', 'KHMER_TRADITIONAL'),
('modern-minimal', 'Modern Minimal', 'MODERN_MINIMAL')
ON CONFLICT DO NOTHING;
