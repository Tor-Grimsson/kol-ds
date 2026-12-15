# Session: Status colours, shadows and effects built and published

**Date:** 2026-12-13
**Agent:** Claude (Fable 5.2, then Opus 5.5)
**Summary:** plan-2026-12-13-status-colours-one-set (W1 to W4, W6) and plan-2026-12-13-shadows-and-effects (all seven W) built under the goal loop; 50 gates clean; kol-theme 0.282.0 and four packages published.

## Changes Made

### Files Modified
- `packages/theme/*.css` — one status set; Minimal out; 173 unused names out (`_local/retired/211-theme-unused/`); shadow set per mode in `kol-components-molecules.css`, old size scale aliased in `kol-design-tokens.css`; glass follows the mode through `.kol-float-glass` in `kol-components-atoms.css`
- `packages/component`, `shell`, `dashboards`, `hardware` — typed shadows read the set; `tone.js` maps glass surfaces to the one class; PlaybackBar blur on a token
- `scripts/scan-theme-unused.mjs` (gate, KEEP sets and ledger aliases), `scripts/validate-shadows.mjs` (new gate), `scripts/extract-styles.mjs` (shadows, glass, typed list, writes `20-effects.md`), `scripts/count-comments.mjs` (now covers `showcase/src` and `apps/*/src`)
- `showcase/src/pages/FoundationsEffects.jsx` + `usage/effects-before.json` — `/foundations/effects`, old beside new
- Docs: `01-tokens`, `02-color`, `09-sizes`, `12-typography-lookup` (by hand), `15-type-ramp`, `18-kolbox-reference`, `03-typography`, `08-motion`, `11-shell-system`, `04-workshop-system`, `06-content-card-system`, new `20-effects`; `04-retirements.md` rows and history; `02-shipped-packages.md`; no-comments rule docs
- Plans: `plan-2026-12-13-shadows-and-effects.md` (BUILT, As built), `plan-2026-12-13-chess-into-apps.md` (PARKED, with his docs-pictures note)

### Features Added/Removed
- Gates `validate:theme-unused` and `validate:shadows` (50 total)
- 2,722 comments out of showcase and apps, code proven identical

## Current State

### Working
- Published and live: kol-theme 0.282.0, kol-component 0.444.0, kol-shell 0.164.1, kol-dashboards 0.23.2, kol-hardware 0.13.3

### Known Issues
- `scripts/generate-lookups.mjs` crashes (reads brand ramps from `packages/framework/kol-brand-color.css`; they live in `kol-color-ramps.css`)
- Two junk fixture files in `apps/folio/src/fixture/data/documents/new/` do not parse; the comments gate skips them
- Repos only on the iMac were not scanned before the 173 left

## Next Steps
1. His look at `/foundations/effects` (`_local/screenshots/137-effects-before.png`, `138-effects-after.png`); drop the before column and `effects-before.json` on his word
2. plan-2026-12-13-chess-into-apps: read kol-chess in full, then write its phases; his docs note (component pictures wikilinked, family-pages 2.1 and 2.2) is open there
