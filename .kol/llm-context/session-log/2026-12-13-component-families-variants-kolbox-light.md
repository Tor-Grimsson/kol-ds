# Session: Component families, no variant names a Style, Kolbox light neutral

**Date:** 2026-12-13
**Agent:** Claude (Opus 5.5 / Fable 5.2)
**Summary:** Built plan-2026-12-13-component-families and plan-2026-12-13-no-variant-names-a-style in full, then plan-2026-12-13-kolbox-light-is-figma-light; closed the four plans whose estate step was already done.

## Changes Made

### Files Modified
- `plan-2026-12-13-component-families.md`: W1 to W6.8 built; 6.7 (DocumentCapsule off float) and 6.8 (Workbox demo board) added after review.
- `plan-2026-12-13-no-variant-names-a-style.md`: built (258 call sites rewritten, new job names).
- `plan-2026-12-13-kolbox-light-is-figma-light.md`: new, built.
- `packages/theme/kol-color.css`: Kolbox light neutral (white grounds, black ink, neutral-ramp fills, neutral oq ladder, track off the canvas); dark page ground `neutral-129`.
- `packages/shell/src/DocumentCapsule.jsx`, `packages/dashboards/src/cards/_shared/ProgressLine.jsx` and the 14 Workbox parts: off float.
- `apps/folio/src/fixture/dashboard.jsx`: a real Workbox board on fixture data.
- Four plans (dropdown, one size, pill, tones) marked CLOSED; their estate step was done earlier.

### Features Added/Removed
- 41 unused components retired; ControlSection, CollectionTable and Workbox renames with aliases.
- Published: kol-component 0.438 to 0.440, kol-theme 0.278.0, kol-shell 0.158 to 0.161, kol-dashboards 0.21 to 0.23, kol-folio 0.7 and 0.8, kol-workshop 0.56, kol-store 0.5, kol-content 0.19.
- Tickets: kol-fxr NoVariantKolbox and KolboxLightNeutral; KolboxColoursNotHolding amended (the beige answer is out of date).

## Current State

### Working
- `pnpm validate` all 43 gates clean. Workbox board at `/workbox` in apps/folio, both Styles.

### Known Issues
- MenuFloat and FloatActionMenu stay float by design (overlay parts).

## Next Steps
1. His look at `_local/screenshots/132-workbox-out-of-float.png`, `133-` and `134-workbox-board-*.png`.
2. Parked: Kolbox light status and palette colours, dark's cream inverse, the Figma library's kolbox light mode.

## Amended — 2026-12-13

- plan-2026-12-13-component-families 6.7 and 6.8 built: DocumentCapsule off float (kol-shell 0.161.0), a Workbox demo board at `/workbox` in apps/folio; ProgressLine off float (kol-dashboards 0.23.0).
- The four plans whose estate step was already done marked CLOSED.
- `06-one-system.md` brought up to date; phase-log entries for the three plans of the day.
- plan-2026-12-13-system-tracker built: `showcase/src/nav/kinds.js`, `scripts/extract-system.mjs`, the generated `docs/documentation/00-overview/08-system-tracker.md` (502 of 640 on, 108 failing, 30 unknown), `validate:system` (44 gates); rule-8 families down from 210 to 60, each rendered by nothing.
