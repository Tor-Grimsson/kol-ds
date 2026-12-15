# Session: Tracker to green, family pages, the two Styles explained

**Date:** 2026-12-13
**Agent:** Claude (Opus 5.5), "Grim"
**Summary:** plan-2026-12-13-tracker-to-green and plan-2026-12-13-family-pages built and published; every preview draws one component, every family has a pictured page, both Styles are documented from computed values.

## Changes Made

### Files Modified
- scripts/extract-system.mjs — check corrected (comments, role mixes, built classes, own rules, ruled scales); tracker 591 of 639 on
- packages/theme/kol-color-ramps.css (new) — the hue ramps moved from kol-framework's brand file
- showcase/index.html — the saved Style stamped before first paint, no fixed `data-theme-variant`
- showcase/src/lib/PreviewCard.jsx — Theme column out; Show all (`examples`, `showAll = 'replace'`), shown only when examples draw something
- showcase/src/previews/* — 156 split into one-component `default` plus `examples` (four agents); ControlSection, RailNav, IconLoader new
- showcase/src/nav/classification.js — the 52 placed (SHOWN_IN, NO_PREVIEW); kinds.js Growth no UI
- scripts/validate-preview-files.mjs — STACKED, TYPED MONO, TYPED COLOUR (CONTENT_COLOUR), UNDRAWN
- scripts/extract-families.mjs, picture-families.mjs, extract-styles.mjs (new) — family pages and pictures, styles.json and 19-styles.md; validate:families and validate:styles in validate-all (46 gates)
- showcase/src/pages/FoundationsStyles.jsx (new) — `/foundations/styles`
- showcase: Settings › Components › "Without a preview" hides unpreviewed components from listings; Related is nested, used by, family (`relatedOf`)
- packages/component/src/molecules/SettingsControls.jsx — `FILL` restored (SettingsRamp threw)
- docs: 03-components/families/ (14 pages, INDEX, pictures), 01-foundations/19-styles.md, operations/03-showcase/07-component-pages.md, system docs and taxonomy linked, phase logs

### Features Added/Removed
- Published: kol-theme 0.279.0 and 0.280.0, kol-component 0.441.0 and 0.441.1, kol-shell 0.162.0, kol-chess 0.14.0, kol-workshop 0.57.0, kol-framework 0.85.0

## Current State

### Working
- `pnpm validate`: all 46 gates clean; one component per card everywhere; 449 previews pictured in both Styles, none empty

### Known Issues
- 48 of 639 components still fail the one-system test, most waiting on the parked kol-fxr work (tracker-to-green W3)

## Next Steps
1. After preview changes: `pnpm picture:families` then `pnpm extract:families`
2. The 48 failing parts once kol-fxr's work lands
