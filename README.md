# Khmer Wedding — Digital Wedding Invitation Platform

A Cambodian-first platform for creating, customizing, publishing, and sharing bilingual digital wedding invitations. Built with a mobile-first guest experience for sharing via Telegram, Messenger, and QR codes.

---

## Highlights & Current Status

### Implemented (Frontend Interactive UI)
- **Bilingual Support (`km` / `en`):** Shared locale switcher with Khmer and English copy across marketing pages, dashboard, and public invitations.
- **Three Wedding Templates:**
  - `luxury-champagne` — *Champagne Promise* (`សន្យាស្នេហ៍ពណ៌មាស`)
  - `khmer-classic` — *Serey Mongkol* (`សិរីមង្គល`)
  - `modern-minimal` — *The Gathered Day* (`ថ្ងៃដ៏មានន័យ`)
- **Public Invitation (`/w/:slug`):**
  - Curtain reveal & devata flower shower animations (GSAP)
  - Couple story, ceremony schedule, venue details, photo gallery, and countdown (`Asia/Phnom_Penh`)
  - YouTube wedding music player with built-in melody fallback
  - Open and Invited-Only RSVP interactions (local mock state)
- **Marketing & Workspace Flows:**
  - Landing page, searchable template gallery, and desktop/mobile template previews (`/templates`, `/templates/:slug`)
  - Auth screens (`/login`, `/register`, `/forgot-password`) and protected couple workspace (`/dashboard`, wedding editor, guest management, settings) using Pinia mock state

> **Note:** Persistence, authentication security, email recovery, and invitation token verification are currently mocked on the frontend while the Spring Boot backend is in the blueprint stage.

### Planned / Blueprint (Backend & Database)
- **REST API Contract (`/api/v1`):** Specified in [docs/API.md](docs/API.md)
- **Database Schema & Migration:** Defined in [database/schema.sql](database/schema.sql) and [database/migrations/V1__initial_schema.sql](database/migrations/V1__initial_schema.sql)
- **Backend Setup Guide:** Spring Boot 3 / Java 21 bootstrap plan in [backend/README.md](backend/README.md)

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Vue 3, TypeScript, Vite, Pinia, Vue Router, Tailwind CSS v4, GSAP, Lucide Icons |
| **Backend (Target)** | Java 21, Spring Boot 3, Spring Security, Spring Data JPA, Flyway |
| **Database (Target)** | PostgreSQL 16+ |
| **Locale & Timezone** | `km` & `en` · `Asia/Phnom_Penh` |

---

## Quick Start (Frontend)

### Prerequisites
- Node.js `20.19+` or `22.12+`
- Git

### Setup & Run
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open the local URL printed by Vite (default: `http://localhost:5173`).

### Available Scripts
Run from `frontend/`:

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run type-check` | Run Vue TypeScript type checking (`vue-tsc --noEmit`) |
| `npm run build` | Type-check (`vue-tsc -b`) and build production bundle (`vite build`) |
| `npm run preview` | Preview the production build locally |

---

## Application Routes

| Route | View |
|---|---|
| `/` | Marketing landing page |
| `/templates` | Template gallery |
| `/templates/:slug` | Template live preview (desktop & mobile) |
| `/w/:slug` | Public wedding invitation microsite |
| `/login`, `/register`, `/forgot-password` | Authentication screens (static demo) |
| `/dashboard` | Couple workspace overview |
| `/dashboard/weddings` | Manage weddings |
| `/dashboard/weddings/:id/editor` | Live invitation editor |
| `/dashboard/guests`, `/dashboard/weddings/:id/guests` | Guest & RSVP management |
| `/dashboard/settings` | Workspace settings |

---

## Repository Structure

```text
.
├── frontend/                  # Vue 3 + TypeScript + Vite SPA
│   ├── src/
│   │   ├── assets/            # Static couple & ceremony photography
│   │   ├── components/        # UI primitives, layouts, templates & wedding widgets
│   │   ├── composables/       # Shared locale & music composables
│   │   ├── data/              # i18n locales (en/km) & typed mock data
│   │   ├── layouts/           # Marketing & dashboard page shells
│   │   ├── pages/             # Route views (marketing, templates, auth, dashboard, invitation)
│   │   ├── router/            # Vue Router configuration & auth guard
│   │   ├── stores/            # Pinia stores (auth, locale, wedding, guest, template)
│   │   ├── styles/            # Design tokens, typography & Tailwind CSS styles
│   │   ├── types/             # TypeScript domain & view-model types
│   │   └── utils/             # Date/time, slug & YouTube helpers
│   └── .env.example           # Frontend environment example (VITE_API_BASE_URL)
├── backend/                   # Spring Boot 3 bootstrap instructions
├── database/                  # PostgreSQL schema & Flyway V1 migration
├── docs/                      # Architecture, API, DB schema, roadmap & requirements
├── AGENTS.md                  # Engineering rules & definition of done
├── SETUP.md                   # Local environment setup notes
├── TODO.md                    # Task tracking across phases
└── .env.example               # Backend environment variable template
```

---

## Documentation & Specifications

- **Architecture:** [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- **API Contract:** [docs/API.md](docs/API.md)
- **Database Design:** [docs/DATABASE.md](docs/DATABASE.md)
- **Implementation Spec & Tasks:** [docs/requirements/IMPLEMENTATION-SPEC.md](docs/requirements/IMPLEMENTATION-SPEC.md) · [docs/IMPLEMENTATION-TASKS.md](docs/IMPLEMENTATION-TASKS.md)
- **Roadmap & Traceability:** [docs/ROADMAP.md](docs/ROADMAP.md) · [docs/traceability.md](docs/traceability.md)
- **Workflow & Standards:** [docs/WORKFLOW.md](docs/WORKFLOW.md) · [AGENTS.md](AGENTS.md) · [SETUP.md](SETUP.md)

---

## Project Principles

1. **Public Experience First:** Prioritize a fast, polished public invitation before adding secondary marketplace features.
2. **Mobile-First:** Design primarily for guests opening links from Telegram, Messenger, and QR codes.
3. **Guest Privacy:** Never expose private guest phone numbers, private notes, or draft data on public endpoints.
4. **Consistent Time Handling:** Store timestamps consistently and display Cambodia time (`Asia/Phnom_Penh`).
5. **No Secrets in Source Control:** Use environment variables (`.env.example` / `frontend/.env.example`) for configuration.

---

## Contributing & License

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).  
Licensed under the [MIT License](LICENSE).
