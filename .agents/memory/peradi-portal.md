---
name: PERADI Portal constraints
description: Non-obvious permanent rules and gotchas for the Portal MUSCAB II DPC PERADI SAI Medan project.
---

## Permanent constraints

- Footer must always say exactly: `"Dikembangkan oleh Irwan, S.H. berkolaborasi dengan Replit © 2026"` — never change or remove.
- Deploy target is Linode VPS, NOT Replit Deployments.
- File uploads use multer local disk (`artifacts/api-server/uploads/`), NOT Replit Object Storage.

## Role system gotcha

`full_access` is NOT automatically included in `requireRole()`. Always write it explicitly:

```typescript
// CORRECT:
requireRole("full_access", "keuangan")
// WRONG (full_access gets 403):
requireRole("keuangan")
```

**Why:** The handoff doc explicitly called this out as a common mistake. The middleware checks exact role membership.

## Express 5 params typing

`req.params["id"]` in Express 5 is typed as `string | string[]`, not `string`. Always cast: `String(req.params["id"])`. Passing it directly to Drizzle `eq()` causes TS2769 overload errors.

**Why:** Express 5 changed the params type to support multi-value params. Drizzle's `eq()` only accepts `string | SQLWrapper`.

## URL routing architecture

Public pages use a custom `useUrlTab()` hook (window.history.pushState + popstate) — NOT wouter. The `/admin` path is handled separately in `main.tsx` mounting `AdminPanel.tsx` which uses wouter internally.

**Why:** Per original agent handoff doc — this was a design decision to avoid React Router dependency for public pages.
