# Detailed Implementation Tasks
Tasks are ordered by dependencies. Mark status in TODO.md as work progresses.

## EPIC 0 — Product and engineering foundation
- [ ] KW-001 Confirm MVP requirements and acceptance criteria.
- [ ] KW-002 Create repository conventions, branch strategy, and PR template.
- [ ] KW-003 Configure frontend linting, formatting, type-check, and test scripts.
- [ ] KW-004 Bootstrap Spring Boot 3 / Java 21 application.
- [ ] KW-005 Configure PostgreSQL local development and Flyway.
- [ ] KW-006 Configure environment variables and secret handling.
- [ ] KW-007 Add CI pipeline for frontend build/tests and backend tests.

## EPIC 1 — Luxury design system and public marketing site
- [ ] FE-101 Define tokens for ivory, espresso, champagne, rose, sage, and Khmer red.
- [ ] FE-102 Configure Noto Serif Khmer, Noto Sans Khmer, Playfair Display, and body font.
- [ ] FE-103 Build buttons, inputs, selects, dialogs, tabs, badges, cards, toast, skeleton.
- [ ] FE-104 Build responsive marketing navigation and footer.
- [ ] FE-105 Build bilingual landing page.
- [ ] FE-106 Build pricing/FAQ/contact informational pages (pricing can be informational only).
- [ ] FE-107 Add SEO metadata and social sharing metadata.

## EPIC 2 — Localization
- [ ] FE-201 Add `km` and `en` locale dictionaries.
- [ ] FE-202 Add language switcher and persisted preference.
- [ ] FE-203 Format dates/times for `Asia/Phnom_Penh`.
- [ ] FE-204 Add Khmer font fallback and line-height rules.
- [ ] QA-201 Test text overflow and typography on real mobile devices.

## EPIC 3 — Template system
- [ ] FE-301 Define typed `WeddingInvitationViewModel`.
- [ ] FE-302 Define template registry by stable template key.
- [ ] FE-303 Implement `luxury-champagne`.
- [ ] FE-304 Implement `khmer-classic`.
- [ ] FE-305 Implement `modern-minimal`.
- [ ] FE-306 Build template gallery with filters and previews.
- [ ] FE-307 Build template detail preview and select action.
- [ ] BE-301 Create template entity, repository, service, and public read API.
- [ ] BE-302 Seed the three initial templates.

## EPIC 4 — Authentication and wedding workspace
- [ ] BE-401 Implement registration/login/logout/current-user endpoints.
- [ ] BE-402 Configure secure session/cookie and CSRF protection.
- [ ] BE-403 Implement users, roles, and user-role persistence.
- [ ] BE-404 Implement wedding and wedding-member entities.
- [ ] BE-405 Enforce owner/member access checks in service layer.
- [ ] FE-401 Build register/login screens and validation.
- [ ] FE-402 Build auth store and API client.
- [ ] FE-403 Build owner dashboard and wedding list.
- [ ] FE-404 Build create-wedding wizard.

## EPIC 5 — Live visual editor
- [ ] FE-501 Build editor shell with section navigation.
- [ ] FE-502 Build reactive editor state and typed section models.
- [ ] FE-503 Build shared live preview renderer.
- [ ] FE-504 Build cover/couple editor.
- [ ] FE-505 Build invitation message and story editor.
- [ ] FE-506 Build date/time and event schedule editor.
- [ ] FE-507 Build venue/map editor.
- [ ] FE-508 Build gallery upload and ordering UI.
- [ ] FE-509 Build theme/template settings.
- [ ] FE-510 Implement debounced autosave and save status.
- [ ] FE-511 Implement draft version conflict handling.
- [ ] FE-512 Implement unsaved-change warning.
- [ ] BE-501 Implement section content and event update APIs.
- [ ] BE-502 Implement media upload authorization and metadata.
- [ ] BE-503 Implement draft version concurrency checks.

## EPIC 6 — Publication and public invitation
- [ ] BE-601 Implement slug generation, validation, and reserved-word checks.
- [ ] BE-602 Implement publication snapshot builder and validation.
- [ ] BE-603 Implement publish/unpublish/republish workflows.
- [ ] BE-604 Implement public invitation endpoint using active snapshot only.
- [ ] FE-601 Build public invitation route `/w/:slug`.
- [ ] FE-602 Build cover, couple, invitation, schedule, venue, gallery, countdown sections.
- [ ] FE-603 Build responsive public template rendering.
- [ ] FE-604 Build not-found/unpublished state.
- [ ] FE-605 Add Open Graph metadata for sharing.

## EPIC 7 — RSVP and guest modes
- [ ] BE-701 Add `rsvp_mode`, `rsvp_enabled`, `allow_rsvp_update`, and `max_party_size`.
- [ ] BE-702 Implement open RSVP endpoint with rate limiting.
- [ ] BE-703 Implement guest CRUD and import.
- [ ] BE-704 Implement random invitation token generation and hash storage.
- [ ] BE-705 Implement token validation, expiry, and revocation.
- [ ] BE-706 Implement invited-only RSVP and response update policy.
- [ ] BE-707 Enforce one response per invited guest per wedding.
- [ ] FE-701 Build RSVP settings in editor.
- [ ] FE-702 Build public RSVP form for open mode.
- [ ] FE-703 Build invited guest link landing and RSVP form.
- [ ] FE-704 Build guest list and import UI.
- [ ] FE-705 Build RSVP dashboard, filters, and response details.
- [ ] FE-706 Build CSV export action.

## EPIC 8 — Sharing and QR
- [ ] BE-801 Generate QR for public invitation URL.
- [ ] BE-802 Generate individual invite links for invited-only mode.
- [ ] FE-801 Build share panel and copy-link action.
- [ ] FE-802 Build QR preview/download.
- [ ] FE-803 Add Telegram/Messenger share links.
- [ ] QA-801 Verify link previews in common messaging apps.

## EPIC 9 — Security, quality, and release
- [ ] QA-901 Test cross-tenant authorization and IDOR cases.
- [ ] QA-902 Test public DTO does not leak guest/private fields.
- [ ] QA-903 Test token expiry/revocation/replay behavior.
- [ ] QA-904 Test RSVP rate limiting and invalid payloads.
- [ ] QA-905 Test image upload validation.
- [ ] QA-906 Test accessibility and reduced motion.
- [ ] QA-907 Test Khmer/English on Android/iOS viewport sizes.
- [ ] OPS-901 Configure production database, storage, TLS, backups.
- [ ] OPS-902 Configure logs, health checks, and monitoring.
- [ ] OPS-903 Prepare release checklist and rollback plan.
