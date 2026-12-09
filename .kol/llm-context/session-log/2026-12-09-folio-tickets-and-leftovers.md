# Session: kol-website's three Folio tickets, kol-print home, the leftovers

**Date:** 2026-12-09
**Agent:** Claude (Grim), with build agents for Resume, the brand book and the Modules page
**Summary:** plan-2026-12-09-folio-tickets-and-leftovers closed: Folio takes features (dashboard, Resume, Print) and reads brand books; kol-print lives here; the module faces have one page; two leftovers fixed.

## Changes Made
- kol-folio 0.5.0: `features.js` (rail place and route per feature), `dashboard`, Resume over a `resume` shelf (`resume.js`, `FolioResume.jsx`, kol-resume), Print (`Print.jsx`, kol-print's PrintStudio), the brand-book reader (`brandBook.js`, `MarkdownBrandBook.jsx`), `docs/03-embeds.md`.
- kol-print 0.2.0 moved here from kol-branding (`packages/print`), PrintStudio at `/studio`; kol-branding's side logged in its own session log.
- kol-component 0.435.0: `FpsReadout` on `kol-ui-value`, shared by FpsChip and CanvasStudio.
- kol-theme 0.275.0: `.kol-hw-panel` keeps a 22 xs.
- Showcase: `/components/modules`, five group tabs, 59 faces.
- apps/folio: the Resume shelf (23 documents from record), the brand book fixture, a stand-in dashboard, kol-print's fixture studio; kol-resume and kol-styleguide kept out of Vite's pre-bundling.
- Lobby: FolioDashboardSlot, FolioResumeFeature, FolioBrandBookMode closed; kol-website's remainders in each resolution.
- kol-fxr pinned to kol-theme 0.275.0 and kol-component 0.435.0.

## Current State
- Every new Folio route opens with 0 page errors on the Folio host; all 43 gates clean.
- kol-website's outbox receipts for the three were not written: this session does not edit kol-website.

## Next Steps
1. kol-website applies the three remainders (dashboard prop, the Resume shelf from `_local/tmp/228-folio-resume/out/resume/`, the brand book's tag).

## Amended — 2026-12-09

- Plan confirmed closed; pushes due in kol-ds-ui, kol-branding and kol-fxr.

## Amended — 2026-12-09 (img pages)

- plan-2026-12-09-img-pages-new-views built: 28 shots in `_local/tmp/232-img-pages-new-views/` from task-scoped servers (stopped after).
- Figma library img-folio gained f5 dashboard to f10 brand book (`3414:10` to `3414:35`), img-workshop gained w5 modules (`3414:40`); 0 overlaps.
- Renders for his look: `_local/screenshots/110-img-folio-new-rows.png`, `111-img-workshop-modules.png`.
