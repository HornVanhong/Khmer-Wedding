# Functional Requirements Document (FRD)
**Project:** Khmer Wedding — Digital Wedding Invitation Platform
**Status:** Draft

## 1. Functional requirements

### FR-001 Authentication
- Links: PRD-001
- Register, login, logout, and retrieve current owner profile.
- Passwords must be hashed by a secure password encoder.
- Unauthorized users cannot access owner resources.

### FR-002 Wedding workspace
- Links: PRD-001
- Owner can create, view, update, and archive a wedding.
- Each wedding belongs to exactly one owner in MVP.

### FR-003 Template selection
- Links: PRD-002
- System provides a template catalogue with preview metadata.
- Owner can select a template for a wedding.

### FR-004 Invitation editing
- Links: PRD-003
- Owner can edit couple names, story/message, event date, schedule items, venue, map URL, gallery images, locale, and theme.
- Draft can be previewed before publication.

### FR-005 Publish and public access
- Links: PRD-004, PRD-006
- Owner can publish/unpublish an invitation.
- Published wedding has a unique URL-safe slug.
- Public endpoint returns only public invitation fields.

### FR-006 RSVP submission
- Links: PRD-005
- Guest submits name, contact (optional), attendance status, party size, and note (optional).
- Server validates party size and rate-limits public submissions.
- Owner can view responses after authentication.

### FR-007 Guest management and export
- Links: PRD-007
- Owner can filter RSVP by status and export CSV.
- Only the wedding owner can read/export guest data.

### FR-008 Sharing
- Links: PRD-006
- Owner can copy invitation URL and generate/download QR code.

## 2. Non-functional requirements
- NFR-001 Performance: public invitation should render quickly on mobile networks; optimize images and lazy-load galleries.
- NFR-002 Security: validate input, encode output, apply authorization checks, rate-limit public RSVP, and protect secrets.
- NFR-003 Privacy: guest responses are private to the owner; collect only necessary data.
- NFR-004 Accessibility: keyboard navigation, readable contrast, semantic HTML, and reduced-motion support.
- NFR-005 Localization: Khmer and English UI; use `Asia/Phnom_Penh` for event display and input.
- NFR-006 Reliability: published invitation remains accessible independently of owner dashboard availability where feasible.
