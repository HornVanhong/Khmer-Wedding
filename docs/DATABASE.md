# Database Design — Confirmed MVP
Database: PostgreSQL. Primary keys: UUID. Timestamps: `TIMESTAMPTZ`. Migrations: Flyway.

## 1. Core entities

### `users`
- `id UUID PK`
- `email VARCHAR(255) UNIQUE NOT NULL`
- `password_hash VARCHAR(255) NOT NULL`
- `display_name VARCHAR(160) NOT NULL`
- `preferred_locale VARCHAR(5) DEFAULT 'km'`
- `status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'`
- `created_at`, `updated_at`

### `roles`, `user_roles`
Platform roles such as USER and ADMIN.

### `weddings`
- `id UUID PK`
- `owner_id UUID FK users`
- `template_id UUID FK templates`
- `slug VARCHAR(80) UNIQUE`
- `groom_name`, `bride_name`
- `status`: DRAFT, PUBLISHED, UNPUBLISHED, ARCHIVED
- `locale`: km or en
- `rsvp_mode`: OPEN or INVITED_ONLY
- `rsvp_enabled BOOLEAN`
- `allow_rsvp_update BOOLEAN`
- `max_party_size SMALLINT`
- `event_date TIMESTAMPTZ`
- `draft_version BIGINT`
- `created_at`, `updated_at`

### `wedding_members`
- `id UUID PK`
- `wedding_id UUID FK`
- `user_id UUID FK`
- `member_role`: OWNER, EDITOR, VIEWER
- Unique `(wedding_id, user_id)`

### `templates`
- `id UUID PK`
- `template_key VARCHAR(80) UNIQUE`
- `name`, `category`: LUXURY, KHMER_TRADITIONAL, MODERN_MINIMAL
- `preview_image_key`
- `supported_locales JSONB`
- `default_config JSONB`
- `is_active BOOLEAN`

### `wedding_contents`
- `id UUID PK`
- `wedding_id UUID FK`
- `section_key VARCHAR(80)`
- `locale VARCHAR(5)`
- `content JSONB`
- Unique `(wedding_id, section_key, locale)`

### `wedding_events`
- `id UUID PK`
- `wedding_id UUID FK`
- `title`, `description`
- `starts_at TIMESTAMPTZ`
- `ends_at TIMESTAMPTZ NULL`
- `venue_name`, `venue_address`, `map_url`
- `sort_order INT`

### `wedding_photos`
- `id UUID PK`
- `wedding_id UUID FK`
- `storage_key`
- `alt_text`
- `sort_order`
- `is_cover BOOLEAN`

### `guests`
- `id UUID PK`
- `wedding_id UUID FK`
- `full_name VARCHAR(160)`
- `phone VARCHAR(40) NULL`
- `email VARCHAR(255) NULL`
- `group_name VARCHAR(120) NULL`
- `invitation_token_hash VARCHAR(255) NULL`
- `token_expires_at TIMESTAMPTZ NULL`
- `token_revoked_at TIMESTAMPTZ NULL`
- `invitation_sent_at TIMESTAMPTZ NULL`
- `created_at`, `updated_at`

A token hash is required for invited-only guests. Never store the raw token.

### `rsvps`
- `id UUID PK`
- `wedding_id UUID FK`
- `guest_id UUID FK NULL` (NULL for open RSVP)
- `guest_name VARCHAR(160)`
- `contact VARCHAR(120) NULL`
- `attendance_status`: ATTENDING, NOT_ATTENDING, MAYBE
- `party_size SMALLINT`
- `note TEXT NULL`
- `submitted_at`, `updated_at`
- Unique `(guest_id)` where guest_id is not null, or enforce unique `(wedding_id, guest_id)` depending on chosen key strategy.

For open RSVP, define duplicate policy before launch: MVP can create separate responses but should add duplicate detection/review. For invited-only mode, one active response per guest per wedding.

### `wedding_publications`
- `id UUID PK`
- `wedding_id UUID FK`
- `publication_version BIGINT`
- `snapshot JSONB NOT NULL`
- `published_at TIMESTAMPTZ`
- `is_active BOOLEAN`
- Unique `(wedding_id, publication_version)`

### Supporting tables
- `media_assets`: uploader, storage key, MIME type, size, dimensions, status.
- `audit_logs`: actor, wedding, action, target, metadata, timestamp.
- `plans`, `subscriptions`: future monetization; not needed for MVP runtime.
- `domain_mappings`: future custom domains; not needed for MVP runtime.

## 2. Important constraints and indexes
- Unique wedding slug.
- Check `rsvp_mode IN ('OPEN','INVITED_ONLY')`.
- Check attendance status enum values.
- Check `party_size BETWEEN 1 AND max_party_size` at service level and reasonable DB bound.
- Index `weddings(owner_id)`.
- Index `weddings(status, slug)`.
- Index `wedding_events(wedding_id, sort_order)`.
- Index `guests(wedding_id)`.
- Index `rsvps(wedding_id, attendance_status)`.
- Unique active publication policy per wedding (partial unique index).
- Do not index or expose raw invitation tokens; only hash.

## 3. Publication snapshot
Public API should read `wedding_publications.snapshot` for the active publication. The snapshot includes only:
- Couple display names
- Localized invitation messages
- Event schedule and venue
- Public photo URLs/metadata
- Template key and safe theme configuration
- RSVP availability and mode-appropriate public form configuration

It must exclude:
- Owner email
- Guest names/list
- Guest phone/email
- Invitation token hashes
- Private notes
- Billing details
