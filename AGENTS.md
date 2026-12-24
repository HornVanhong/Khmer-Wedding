# Khmer Wedding — Agent & Developer Instructions

## Product
Build a Cambodian-first digital wedding invitation platform. Couples create a wedding microsite, publish it at a shareable slug URL, and manage guest responses.

## Stack
- Frontend: Vue 3 + TypeScript + Vite, Pinia, Vue Router, Tailwind CSS.
- Backend: Java 21 + Spring Boot 3, Spring Security, Spring Data JPA, PostgreSQL, Flyway.
- API prefix: `/api/v1`.
- Timezone: `Asia/Phnom_Penh`.
- Locale support: `km` and `en`.

## Architecture rules
- Keep UI components presentational; put reusable business logic in composables and stores.
- Use typed API DTOs. Never expose JPA entities directly from controllers.
- Validate all input on the server. Client validation is for UX only.
- Public invitation endpoints return only published, public-facing fields.
- Owner dashboard and guest-management endpoints require authentication and ownership checks.
- Do not store secrets in source control. Use environment variables.
- Use database migrations; do not rely on automatic schema mutation in production.
- Every requirement and commit must reference an ID (FR-/NFR-/CHORE-###).

## Commands
Frontend:
```bash
cd frontend
npm install
npm run dev
npm run build
npm run type-check
```
Backend commands will be documented after Spring Boot bootstrap.

## Definition of done
- Acceptance criteria are met.
- Tests cover happy path and relevant failure paths.
- `npm run build` succeeds for frontend changes.
- No secrets, real personal data, or unlicensed media are committed.
- Update `docs/traceability.md` and `TODO.md`.
