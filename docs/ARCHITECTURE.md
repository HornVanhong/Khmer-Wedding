# Architecture Overview

## System context
```text
Couple / Guest
     |
     v
Vue 3 SPA + Public Invitation Pages
     |
     | HTTPS / JSON REST
     v
Spring Boot API (/api/v1)
     |
     +---- PostgreSQL (users, weddings, events, RSVPs, media metadata)
     |
     +---- Object storage (uploaded photos; S3-compatible in production)
     |
     +---- QR generation (frontend or backend utility)
```

## Frontend modules
- `public`: landing page, template gallery, public wedding page, RSVP form
- `auth`: registration, login, session state
- `dashboard`: wedding list, editor, guest responses, sharing
- `templates`: template registry and reusable invitation layouts
- `shared`: API client, locale utilities, UI components, validation

## Backend modules (target)
- `auth`: authentication and authorization
- `wedding`: wedding CRUD and publication
- `template`: template catalogue
- `event`: schedule items
- `rsvp`: public submission and owner management
- `media`: upload metadata and access policy
- `sharing`: slug and QR support

## API conventions
- Prefix: `/api/v1`
- JSON request/response DTOs; never expose persistence entities.
- Errors use a consistent shape: `timestamp`, `status`, `code`, `message`, `path`, `fieldErrors`.
- Public read endpoints expose only published invitation data.
- Owner endpoints verify ownership on every request.

## Security decisions
- Use Spring Security; prefer secure HttpOnly cookie-based session or short-lived access token with refresh strategy after threat review.
- Hash passwords with Argon2id or BCrypt.
- Apply rate limits to login and public RSVP.
- Validate uploaded file type, size, and content; store outside application webroot.
- Do not put guest phone numbers or private notes in public DTOs.
