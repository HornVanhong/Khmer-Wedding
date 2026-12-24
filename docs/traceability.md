# Traceability Matrix

| BR | PRD | FR | Test / evidence | Status |
|---|---|---|---|---|
| BR-001 | PRD-001, PRD-002, PRD-003, PRD-004 | FR-001, FR-002, FR-003, FR-004, FR-005 | TBD | Draft |
| BR-002 | PRD-004, PRD-006 | FR-005, FR-008 | TBD | Draft |
| BR-003 | PRD-005, PRD-007 | FR-006, FR-007 | TBD | Draft |
| BR-004 | PRD-002, PRD-003, PRD-004, PRD-008 | FR-003, FR-004 | TBD | Draft |
| BR-005 | PRD-001, PRD-005, PRD-007 | FR-001, FR-006, FR-007 | TBD | Draft |

## Frontend static UI foundation

| Requirement | Evidence | Status |
|---|---|---|
| FE-102 / FR-002 / FR-004 / FR-017 | Typed local mock data and Pinia stores for weddings, guests, and templates | Complete |
| FE-202 / FR-004 / FR-005 | Reusable template and wedding cards, status/stat components, marketing and dashboard layouts | Complete |
| FE-203 / FR-015 | Shared locale store/composable used by navigation, template cards, dates, and dashboard navigation | Complete |
| FE-204 / NFR-009 | Responsive mobile navigation and dashboard shell components | Complete |

## Phase 3 — Router and marketing pages

| Requirement | Evidence | Status |
|---|---|---|
| FE-205 / FR-004 / FR-005 | Vue Router routes for landing, template gallery, template preview, login, register, and forgot password | Complete |
| FE-206 / FR-004 / FR-005 | Responsive landing page with required marketing sections; searchable/filterable gallery and desktop/mobile template previews | Complete |
| FE-207 / FR-001 | Local validation and static feedback on login, registration, and password recovery screens; no real account or email actions | Complete (static UI) |
| FE-208 / FR-015 / NFR-009 | Marketing layout, responsive navigation, locale switcher, and visible English/Khmer content | Complete |

## Phase 4 — Wedding templates and public invitation

| Requirement | Evidence | Status |
|---|---|---|
| FE-303 / FR-012 / FR-015 | Distinct luxury champagne renderer with editorial serif layout and floral flourishes | Complete (static) |
| FE-304 / FR-012 / FR-015 | Distinct Khmer classic renderer with Khmer copy, red/gold palette, and double-line ornamental frame | Complete (static) |
| FE-305 / FR-012 / FR-015 | Distinct modern minimal renderer with neutral split layout and photography | Complete (static) |
| FE-306 / FR-012 / FR-016 | `/w/:slug` public invitation route with couple story, countdown, schedule, venue preview, gallery, closing and bilingual content; sample subdomain label | Complete (static) |
| FE-307 / FR-018 / FR-019 / FR-020 | Local RSVP mode switch, open form, labeled mock invitation code check and local feedback | Complete (mock only) |
