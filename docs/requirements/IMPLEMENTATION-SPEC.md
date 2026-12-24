# Detailed Implementation Specification
**Product:** Khmer Wedding — Digital Wedding Invitation Platform
**Version:** 1.0 (Confirmed decisions)
**Status:** Approved for MVP planning

## 1. Confirmed product decisions

| Decision | Confirmed choice | Implementation |
|---|---|---|
| Public URL | Platform path URL | `https://khmerwedding.com/w/{slug}` |
| Editor | Live visual editor | Editor form and preview update together; autosave drafts |
| RSVP | Both modes | Open RSVP and invited-guest-only RSVP |
| Templates | All three categories | Luxury, Khmer Traditional, Modern Minimalist |
| Languages | Khmer + English | UI locale and invitation content locale support |

Custom domains are not part of MVP. Design URL resolution so custom domains can be added later without changing invitation content or slug identity.

## 2. Product scope and terminology

- **Platform user:** Account holder who creates/manages weddings.
- **Wedding:** A tenant-owned invitation project.
- **Wedding member:** A user invited by the owner to collaborate (MVP may initially expose owner-only access; schema supports collaboration).
- **Template:** A reusable visual layout with a stable `template_key`.
- **Invitation:** Public presentation of a published wedding.
- **Guest:** A person invited to a wedding; may be represented in a private guest list.
- **RSVP:** A guest attendance response.
- **Invitation token:** Random, unguessable credential used to associate a guest with a private invitation. Never use sequential IDs or phone numbers as tokens.

## 3. Roles and access rules

### Platform roles
- `USER`
- `ADMIN`

### Wedding member roles (schema-ready)
- `OWNER`
- `EDITOR`
- `VIEWER`

### Access matrix
| Resource/action | Anonymous visitor | Guest with valid invite token | Owner/member | Admin |
|---|---:|---:|---:|---:|
| Browse active templates | Yes | Yes | Yes | Yes |
| View published public invitation | Yes | Yes | Yes | Yes |
| View private guest list | No | No | Authorized owner/member | Admin policy |
| Submit open RSVP | If enabled | Yes | Yes | Yes |
| Submit invited-only RSVP | No | Yes | Yes | Yes |
| Edit wedding | No | No | Owner/editor | Admin support policy |
| Publish/unpublish | No | No | Owner | Admin policy |
| Export RSVP/guest data | No | No | Owner/authorized member | Admin policy |

All owner/member access must verify membership for the specific wedding. Do not trust a `weddingId` supplied by the client without authorization checks.

## 4. Public URL and slug rules

- Canonical MVP URL: `https://{platform-domain}/w/{slug}`.
- Slug is unique, lowercase, URL-safe, and immutable after publication by default.
- Suggested allowed characters: `a-z`, `0-9`, and hyphens.
- Suggested length: 3–80 characters.
- Generate a suggested slug from couple names; owner may edit before first publication.
- Reserve platform routes and blocked words.
- Return a generic not-found response for unpublished, archived, or unknown public slugs.
- Do not reveal whether a private/unpublished wedding exists.
- Custom domain mapping is a future extension; keep a future `domain_mappings` design possible.

## 5. Live visual editor requirements

### Layout
Desktop:
- Left: section navigation and editing controls.
- Center: live invitation preview.
- Optional right panel: design settings / properties.
- Header: wedding title, draft status, save status, preview, publish.

Mobile:
- Editor controls and preview switch through tabs or a stacked layout.
- Preview must match the public invitation rendering as closely as possible.

### Editable sections
1. Cover and couple names
2. Invitation message
3. Couple story
4. Main event date/time
5. Event schedule
6. Venue and map link
7. Photo gallery
8. RSVP settings
9. Closing message
10. Theme settings (template, palette options, typography options within template constraints)

### Editor behavior
- Update preview immediately from local editor state.
- Debounce autosave (suggested 700–1200 ms after the last change).
- Show `Saving`, `Saved`, and `Save failed` states.
- Keep a local unsaved-change indicator.
- Provide explicit Preview and Publish actions.
- Publishing must validate required fields and persist a published snapshot/version.
- Draft changes after publication must not silently alter the live invitation. Provide an explicit republish action.
- Warn before navigating away when changes have not been saved.
- Autosave failures must preserve local edits and provide retry.
- Use optimistic concurrency (`version` or `updated_at`) to avoid overwriting another editor's changes.

### Template architecture
A template is a renderer, not a separate data model:
- `template_key` selects a registered Vue template component.
- Components consume a shared, typed `PublicWeddingInvitation` view model.
- Content and event data are independent of template styling.
- All templates must support Khmer and English.
- Template-specific optional settings live in validated JSON configuration; never accept arbitrary executable HTML/CSS from users.

Initial template keys:
- `luxury-champagne`
- `khmer-classic`
- `modern-minimal`

## 6. RSVP modes

Wedding setting `rsvp_mode`:
- `OPEN`: Anyone who can access the published invitation can submit RSVP.
- `INVITED_ONLY`: A guest must use a valid invitation token/link to submit RSVP.

### Open RSVP
- Guest enters name, attendance status, party size, optional contact, optional note.
- Rate limit by IP/session and wedding.
- Apply CAPTCHA or other anti-abuse control if abuse is observed.
- Allow owner to configure whether contact is required and maximum party size.

### Invited-only RSVP
- Owner imports or adds guest records.
- Generate a cryptographically random invitation token for each guest.
- Store only a secure hash of the token; show the raw token only when creating or regenerating the invite link.
- Invitation link format: `/w/{slug}/invite/{token}`.
- Verify token belongs to that wedding and is active, not revoked, and not expired.
- Token grants RSVP access only; it does not grant access to the private guest list.
- Guest can submit/update RSVP according to wedding policy.
- Support token revocation and regeneration.
- Avoid exposing guest names/contact details through public lookup endpoints.

### RSVP policy
- Attendance statuses: `ATTENDING`, `NOT_ATTENDING`, `MAYBE`.
- Party size: integer, minimum 1, maximum configured per wedding.
- Owner can choose whether a guest may update their response.
- Use an idempotency strategy or unique guest-to-wedding response rule to avoid accidental duplicate records.
- Store RSVP timestamps and audit changes.

## 7. Functional requirements and acceptance criteria

### Account and workspace
- FR-001: User can register, log in, log out, and view own profile.
- FR-002: User can create and manage wedding projects.
- FR-003: Every wedding has an owner and ownership is enforced server-side.

### Templates and editor
- FR-004: User can browse and preview active templates.
- FR-005: User can select one of the three MVP template categories.
- FR-006: User can edit all MVP invitation sections.
- FR-007: Preview updates immediately when editor state changes.
- FR-008: Draft autosaves and displays save state.
- FR-009: User can preview without publishing.
- FR-010: User can publish only when required content is valid.
- FR-011: Draft changes to an already published wedding require explicit republishing.

### Public invitation
- FR-012: Published wedding is available at `/w/{slug}`.
- FR-013: Public response contains only fields intended for guests.
- FR-014: Unpublished wedding is not publicly accessible.
- FR-015: Invitation supports Khmer and English content.
- FR-016: Public page includes schedule, venue/map, gallery, countdown, and RSVP when enabled.

### Guests and RSVP
- FR-017: Owner can create, update, import, and deactivate guest records.
- FR-018: Wedding owner can choose `OPEN` or `INVITED_ONLY`.
- FR-019: Open RSVP is accepted only when mode permits it.
- FR-020: Invited-only RSVP requires a valid invitation token.
- FR-021: Owner can filter and export RSVP responses.
- FR-022: Public endpoints never disclose private guest contact data.

### Sharing
- FR-023: Owner can copy the public invitation URL.
- FR-024: Owner can generate/download QR code for public URL.
- FR-025: Invited-only mode can generate individual guest invitation links/QR codes.

## 8. Publication model

Recommended MVP:
- `weddings` stores editable draft data.
- `wedding_publications` stores a validated published snapshot (JSONB) and publication version.
- Public API reads the latest active publication snapshot, not partially edited draft tables.
- Publishing creates a new publication record and marks it active.
- Unpublishing disables public access without deleting the draft.

This keeps live invitations stable while owners edit a new draft.

## 9. Non-functional requirements

- NFR-001: Mobile-first public invitation performance.
- NFR-002: Secure authentication and per-wedding authorization.
- NFR-003: Public/private DTO separation.
- NFR-004: Rate limiting for login, token validation, and RSVP.
- NFR-005: File upload validation, image size limits, and safe object storage.
- NFR-006: Khmer font rendering tested on real devices.
- NFR-007: All event instants stored as `TIMESTAMPTZ`; display in `Asia/Phnom_Penh`.
- NFR-008: Audit important publish, RSVP, and guest-token actions.
- NFR-009: Accessible forms, keyboard navigation, semantic structure, reduced motion.
- NFR-010: Database migrations are version-controlled with Flyway.

## 10. Out of scope for MVP
- Custom domains
- Payment gateway and subscriptions
- Wedding planner marketplace
- AI invitation generation
- Native mobile apps
- Advanced analytics
- Multi-owner collaboration UI (schema can support it)
