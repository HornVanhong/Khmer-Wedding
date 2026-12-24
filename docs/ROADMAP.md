# Development Roadmap — Confirmed Decisions
Target planning horizon: 12 weeks for a focused MVP team. Actual duration depends on team size and testing feedback.

| Weeks | Milestone | Exit criteria |
|---|---|---|
| 1–2 | Foundation, design system, localization | App shell, bilingual UI, tokens, public landing |
| 3–4 | Templates and live editor | Three templates render shared data; editor preview updates live |
| 5–6 | Backend, auth, workspace | Auth, ownership, wedding CRUD, template API |
| 7–8 | Publication and public invitation | Slug route, validated snapshots, publish/unpublish |
| 9–10 | RSVP modes and guest management | Open and invited-only RSVP, private guest dashboard |
| 11–12 | QR, QA, security, deployment | Share links, exports, security tests, production deployment |

## Milestone gates
- Gate 1: Product and data model reviewed.
- Gate 2: Three template components pass responsive and localization tests.
- Gate 3: Live editor autosave and preview work without data loss.
- Gate 4: Published snapshot is isolated from draft edits.
- Gate 5: Both RSVP modes pass authorization and abuse tests.
- Gate 6: Production release checklist is signed off.

## Dependency notes
- Do not build payment/subscription workflows before validating demand.
- Do not build custom domains in MVP.
- Build invited-only token access before distributing private guest invitation links.
- Public invitation rendering must be based on a published snapshot, not the editable draft.
