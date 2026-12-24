# Khmer Wedding — Digital Wedding Invitation Platform

A Cambodian-first platform for creating, publishing, and sharing elegant digital wedding invitations.

## Product direction
- **Product type:** Multi-tenant wedding invitation platform
- **Audience:** Couples, families, wedding planners, and guests in Cambodia
- **Languages:** Khmer and English
- **Initial visual direction:** Premium editorial, warm ivory, champagne gold, muted rose, with optional Khmer traditional templates
- **Frontend:** Vue 3, TypeScript, Vite, Pinia, Vue Router, Tailwind CSS
- **Backend:** Java 21, Spring Boot 3, Spring Security, Spring Data JPA
- **Database:** PostgreSQL
- **API style:** REST, versioned under `/api/v1`

## Repository map
- `frontend/` — Vue 3 application starter
- `backend/` — Spring Boot implementation plan and API contract starter
- `database/schema.sql` — initial relational schema
- `docs/` — product requirements, architecture, roadmap, and workflow
- `.claude/`, `.codex/`, `AGENTS.md` — AI-agent development guardrails and workflow

## Quick start: frontend
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite.

## Backend setup
See `backend/README.md`. The backend folder contains the implementation blueprint and API contract; generate the Spring Boot application from Spring Initializr using Java 21, Spring Web, Spring Security, Spring Data JPA, Validation, PostgreSQL Driver, Flyway, and Lombok (optional).

## Project principles
1. Build an excellent public invitation experience before adding complex marketplace features.
2. Mobile-first: most guests will open invitations from Telegram, Messenger, or QR codes.
3. Never expose private guest information publicly.
4. Store dates and times consistently; display Cambodia time (`Asia/Phnom_Penh`).
5. Use real content only after the owner confirms it; all demo data is clearly marked.

## Development workflow
Requirements → spec → tests → implementation → verification. See `docs/WORKFLOW.md`.

## Confirmed product specification
Read these before implementation:
- `docs/requirements/IMPLEMENTATION-SPEC.md`
- `docs/DATABASE.md`
- `docs/API.md`
- `docs/IMPLEMENTATION-TASKS.md`
- `database/migrations/V1__initial_schema.sql`

Confirmed: `/w/{slug}` URLs, live visual editor, both RSVP modes, three template categories, Khmer + English.
