# Test Plan
## 1. Tooling
- Frontend: Vitest + Vue Test Utils (to configure)
- Backend: JUnit 5 + Spring Boot Test + Testcontainers (to configure)
- API: integration tests for auth, ownership, publication, RSVP, and export

## 2. MVP test scenarios
- A visitor can browse templates without authentication.
- An owner can create and edit only their own wedding.
- A draft invitation is not accessible through the public endpoint.
- A published invitation is accessible by its slug.
- A guest can submit a valid RSVP.
- Invalid party size and malformed fields are rejected.
- A guest cannot retrieve another guest's private contact details.
- A non-owner cannot view or export RSVP data.
- Khmer and English text render correctly on mobile viewport sizes.
