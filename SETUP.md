# Local Setup

## Requirements
- Node.js 20.19+ or 22.12+
- Java 21 (backend phase)
- PostgreSQL 16+ (backend phase)
- Git

## Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
The starter landing page is a UI foundation. The editor, API integration, authentication, RSVP persistence, and real template engine are planned work, not implemented yet.

## Backend
See `backend/README.md` and `docs/ARCHITECTURE.md`.

## AI coding workflow
1. Read `AGENTS.md`.
2. Read the relevant requirements in `docs/requirements/`.
3. Claim a task in `TODO.md`.
4. Create a spec and tests before implementation.
5. Verify and update `docs/traceability.md`.
