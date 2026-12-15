---
component: Folio
source: kol-website/apps/record/src/pages/Dashboard.jsx
staged: 2026-12-09
status: draft
deps: [Folio]
---

# FolioDashboardSlot

Folio takes an optional dashboard from its host, the way it takes `client`. From kol-website plan `2026-12-09-record-into-folio` W2 2.1. Record runs `@kolkrabbi/kol-folio@0.4.2` at `/folio` since 2026-12-09 (FolioFromPackage closed); its Dashboard is the last record page that should live inside Folio.

## Record today
- `apps/record/src/pages/Dashboard.jsx` (136 lines): tabs Tasks, Capture, Projects, Calendar, Metrics, Links, from `src/components/Dashboard*.jsx`.
- It owns its board (media's D1, prefs `dashboard`, read from and PUT to media's `/api/prefs`).
- Routes: `/dashboard` inside record's frame, and `/kiosk` bare for an always-on display.

## Ask
- An optional prop on `<Folio>` (e.g. `dashboard={<Dashboard />}` or a component) that gives Folio a Dashboard entry in its sidebar and a route under `base`.
- Folio draws the frame; the host's dashboard draws the content. No dashboard passed, no entry.

## Done when
A kol-folio release where a host-passed dashboard shows as a sidebar entry and route; absent, nothing changes.

## Return
Record passes its Dashboard to Folio and `/dashboard` hands off to `/folio/dashboard`; `/kiosk` stays bare in record.


## ✅ RESOLUTION — 2026-12-09

kol-folio **0.5.0**: `<Folio dashboard={…}>` (a node or a component) gives a Dashboard place in the library's rail and `/dashboard` under `base`, drawn inside Folio's browser frame; none passed, the rail and routes are unchanged (`packages/folio/src/features.js`, `Folio.jsx`, `Browser.jsx`, `FolioRoutes.jsx`). Opened in kol-ds-ui's Folio host with a stand-in board: 0 page errors.

**Remainder for kol-website:** record passes its Dashboard to `<Folio dashboard>`; `/dashboard` hands off to `/folio/dashboard`; `/kiosk` stays bare in record.
