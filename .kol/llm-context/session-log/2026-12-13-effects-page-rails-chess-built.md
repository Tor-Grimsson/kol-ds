# Session: Effects page on one Style, rails matched, chess into apps

**Date:** 2026-12-13
**Agent:** Claude (Opus 5.5), W5 by a kol-build-agent
**Summary:** plan-2026-12-13-effects-page-and-rails built in full under the goal loop; 50 gates clean; kol-theme 0.283.0, kol-workshop 0.58.0, kol-chess 0.15.0 published.

## Changes Made

### Files Modified
- `showcase/src/pages/FoundationsEffects.jsx` — one column on the live Style and mode; tile shows its token, hover Tooltip shows the value, press copies `var(--token)`; old page and `effects-before.json` to `_local/retired/212-effects-page-before-tiles/`
- `showcase/src/lib/ShellChrome.jsx` — own icons for Styles, Effects, the four icon sets, Signal's categories, Type roles, three docs folders; right rail action icons at 18
- `packages/workshop/src/shell/RailSection.jsx` (chevron on `--kol-app-chev-sm`), `RightRail.jsx` (icons 18, related docs get the page icon, `.shell-rail-toc-list`)
- `packages/theme/kol-components-workshop.css` — both rails share label padding, 16 inset and category rule; the line only on This page
- `apps/chess/` (new), `packages/chess` GamePaste, `public/chess/` assets; consumption and shadows gates cover the app
- `scripts/extract-styles.mjs` — the effects doc's line about the page
- Docs: `04-compositions/04-workshop-system.md` (rail ruling), phase log `2026-12-13-effects-page-and-rails.md`, shipped packages, family pages and tracker regenerated
- Plans: `plan-2026-12-13-effects-page-and-rails.md` BUILT with the 5.1 sort table; ship decision and kol-chess rebuild wait in `plan-2026-12-13-chess-into-apps.md`

## Current State

### Working
- `pnpm chess` runs on fixtures; `apps/chess/src/brains/mode.js` flips to live (Stockfish, opponent, DuckDB proven in Playwright)
- 8 chess routes, four Style and mode pairs, 0 page errors; 103 of 103 unit tests

### Known Issues
- Chess copy changed for gates: middots to commas, "first rung" to "first step"; two Buttons lost `tone="inverted"`
- `scripts/generate-lookups.mjs` still crashes (brand ramps path)

## Next Steps
1. His look at `_local/screenshots/141` to `146`
2. The chess talk: what ships (engine, opponent, database, review), then kol-chess builds from the package; his docs-pictures note waits there too
