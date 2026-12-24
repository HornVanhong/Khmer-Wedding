# TODO — Khmer Wedding
**Status:** Confirmed product decisions; ready for implementation planning.

## Confirmed decisions
- Public URL: `/w/{slug}` on platform domain.
- Editor: live visual editor with autosave and explicit publish.
- RSVP: OPEN and INVITED_ONLY modes.
- Templates: Luxury, Khmer Traditional, Modern Minimalist.
- Languages: Khmer and English.

## Implementation tasks
See `docs/IMPLEMENTATION-TASKS.md` for full task breakdown.

| ID | Task | Priority | Status |
|---|---|---|---|
| KW-001 | Approve MVP requirements | P0 | Ready |
| KW-004 | Bootstrap Spring Boot backend | P0 | Ready |
| FE-101 | Create luxury design tokens | P0 | Ready |
| FE-201 | Configure Khmer/English localization | P0 | Ready |
| FE-301 | Define shared invitation view model | P0 | Ready |
| FE-303 | Implement luxury template | P0 | Ready |
| FE-304 | Implement Khmer traditional template | P0 | Ready |
| FE-305 | Implement modern minimal template | P0 | Ready |
| FE-501 | Build live editor shell | P0 | Ready |
| FE-510 | Implement autosave | P0 | Ready |
| BE-602 | Build publication snapshots | P0 | Ready |
| BE-702 | Implement open RSVP | P0 | Ready |
| BE-704 | Implement invitation token system | P0 | Ready |
| BE-706 | Implement invited-only RSVP | P0 | Ready |
| FE-705 | Build RSVP dashboard | P1 | Ready |
| FE-802 | Build QR preview/download | P1 | Ready |

## Frontend phase tracking

| ID | Task | Status | Evidence |
|---|---|---|---|
| FE-102 | Static UI state foundations and typed mock data | Complete | Pinia locale, wedding, guest, and template stores; mock data modules |
| FE-202 | Reusable components and shared layouts | Complete | Common, layout, and wedding component folders; responsive marketing/dashboard layouts |
| FE-203 | Khmer and English UI integration foundations | Complete | Shared language switcher and localized template, navigation, and component labels |
| FE-204 | Responsive shared application shell | Complete | Mobile navigation and horizontally scrollable dashboard navigation |

| FE-205 | Configure public marketing and auth routes | P0 | Complete |
| FE-206 | Build landing page, template gallery and template preview | P0 | Complete |
| FE-207 | Build static login, register and password recovery screens | P0 | Complete |
| FE-208 | Integrate shared Khmer/English marketing navigation | P0 | Complete |

Phase 3 is complete. Static forms provide local validation and explanatory feedback only; account and recovery flows require a later implementation phase.

## Phase 4 — Wedding templates and public invitation

| ID | Task | Priority | Status |
|---|---|---|---|
| FE-303 | Implement luxury champagne invitation renderer | P0 | Complete (static) |
| FE-304 | Implement Khmer classic invitation renderer | P0 | Complete (static) |
| FE-305 | Implement modern minimal invitation renderer | P0 | Complete (static) |
| FE-306 | Build bilingual public invitation sections and subdomain preview | P0 | Complete (static) |
| FE-307 | Add open and invited-only mock RSVP interactions | P0 | Complete (static) |

RSVP feedback remains local to the page. The private invitation example code `DEMO-7K4P` is a clearly labeled mock; no token security or data persistence is provided. Invitation domain labels are sample previews only.
