# API Contract — MVP
Base path: `/api/v1`. JSON. Use DTOs and consistent error responses.

## Authentication
| Method | Path | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public, rate limited |
| POST | `/auth/logout` | Authenticated |
| GET | `/users/me` | Authenticated |

Prefer secure HttpOnly cookie session authentication with CSRF protection. Exact session/token strategy must be decided before implementation.

## Templates
| Method | Path | Access |
|---|---|---|
| GET | `/templates?category=LUXURY` | Public |
| GET | `/templates/{templateKey}` | Public |

## Weddings
| Method | Path | Access |
|---|---|---|
| POST | `/weddings` | Authenticated |
| GET | `/weddings` | Authenticated |
| GET | `/weddings/{weddingId}` | Wedding member |
| PATCH | `/weddings/{weddingId}` | Owner/editor |
| DELETE | `/weddings/{weddingId}` | Owner |
| POST | `/weddings/{weddingId}/publish` | Owner |
| POST | `/weddings/{weddingId}/unpublish` | Owner |
| POST | `/weddings/{weddingId}/republish` | Owner |

## Editor and content
| Method | Path | Access |
|---|---|---|
| GET | `/weddings/{id}/editor` | Owner/editor |
| PUT | `/weddings/{id}/content/{sectionKey}` | Owner/editor |
| PUT | `/weddings/{id}/events` | Owner/editor |
| PUT | `/weddings/{id}/photos/order` | Owner/editor |
| PATCH | `/weddings/{id}/settings` | Owner |
| POST | `/weddings/{id}/preview` | Owner/editor |

Use `If-Match` or a `draftVersion` field for optimistic concurrency. Autosave requests should be idempotent where practical.

## Public invitation
| Method | Path | Access |
|---|---|---|
| GET | `/public/weddings/{slug}` | Public, published only |
| GET | `/public/weddings/{slug}/invite/{token}/context` | Valid token |
| POST | `/public/weddings/{slug}/rsvps` | Public if OPEN; valid token if INVITED_ONLY |

For invited-only RSVP, accept token via a carefully designed request header or request body; avoid logging token values. Do not put tokens in analytics/referrer URLs. If using link tokens, exchange them for a short-lived, HttpOnly, scoped guest session and redirect to a clean URL.

## Guest management
| Method | Path | Access |
|---|---|---|
| GET | `/weddings/{id}/guests` | Owner/editor |
| POST | `/weddings/{id}/guests` | Owner/editor |
| POST | `/weddings/{id}/guests/import` | Owner/editor |
| PATCH | `/weddings/{id}/guests/{guestId}` | Owner/editor |
| POST | `/weddings/{id}/guests/{guestId}/invite-link` | Owner/editor |
| POST | `/weddings/{id}/guests/{guestId}/revoke-token` | Owner |
| DELETE | `/weddings/{id}/guests/{guestId}` | Owner |

## RSVP management
| Method | Path | Access |
|---|---|---|
| GET | `/weddings/{id}/rsvps` | Owner/editor |
| GET | `/weddings/{id}/rsvps/export` | Owner |
| PATCH | `/weddings/{id}/rsvps/{rsvpId}` | Owner/editor |

## Sharing and media
| Method | Path | Access |
|---|---|---|
| GET | `/weddings/{id}/share` | Owner/editor |
| POST | `/weddings/{id}/qr-code` | Owner/editor |
| POST | `/weddings/{id}/media/upload-url` | Owner/editor |
| POST | `/weddings/{id}/media/complete` | Owner/editor |

## Example: create wedding
Request:
```json
{
  "groomName": "Vanhong",
  "brideName": "Sophea",
  "templateKey": "luxury-champagne",
  "locale": "km",
  "rsvpMode": "OPEN"
}
```

## Example: update RSVP settings
```json
{
  "rsvpEnabled": true,
  "rsvpMode": "INVITED_ONLY",
  "allowRsvpUpdate": true,
  "maxPartySize": 3
}
```

## Example: open RSVP
```json
{
  "guestName": "Dara",
  "contact": "012345678",
  "attendanceStatus": "ATTENDING",
  "partySize": 2,
  "note": "Thank you for inviting me."
}
```

## Example: invited-only RSVP
The server resolves the guest from a validated invitation token/session. The client must not choose `guestId` in the request body. The server associates the RSVP with the authenticated guest invitation context.

## Standard error shape
```json
{
  "timestamp": "2026-12-24T10:00:00Z",
  "status": 400,
  "code": "VALIDATION_ERROR",
  "message": "Please review the submitted fields.",
  "fieldErrors": {
    "partySize": "Party size exceeds the allowed limit."
  }
}
```
