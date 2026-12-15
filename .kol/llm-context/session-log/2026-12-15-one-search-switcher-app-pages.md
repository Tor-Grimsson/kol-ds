# Session: One search, Folio's host pages and switcher, a page for every app

**Date:** 2026-12-15
**Agent:** Claude Fable 5.2 (Grim)
**Summary:** Folio takes a host's pages and has the switcher, every app searches through one model, the showcase points are fixed, and all of it is published.

## Changes Made

### Files Modified
- `packages/search/src/model.js`, `packages/component/src/hooks/useSearch.js`, `packages/shell/src/CatalogSearch.jsx`: the one search, its wiring and its results view
- `packages/folio/src/`: host `pages` and `account`, the switcher, the search (`search.js`)
- `apps/chess/src/lib/search.js`, `packages/workshop/src/search/SearchPage.jsx`: chess and the showcase on the same search
- `apps/layouts/src/search/`: the extreme cases, at `/app/search`
- `docs/documentation/04-compositions/29-chassis.md`, `30-search-system.md`, `docs/documentation/09-apps/`: the Chassis, the search system, a page per app and feature
- `scripts/validate-app-pages.mjs`: gate 52, fails on an app place with no page
- `scripts/lib/preview-stack.mjs`: no longer reads a helper and the default after it as one part

### Features Added/Removed
- First wave: kol-folio 0.9.0 with kol-component 0.449.0
- Second wave: kol-theme 0.288.0, kol-search 0.5.0, kol-markdown 0.2.2, kol-component 0.450.0, kol-shell 0.168.0, kol-workshop 0.59.0, kol-folio 0.10.0
- Finished lobby tickets moved to `.kol/llm-context/lobby-history/`; `OneSearch` filed to kol-fxr, kol-website and kol-monitor

## Current State

### Working
- 52 of 52 source gates; Folio, chess, the showcase and the extreme cases walked in a browser

### Known Issues
- `pnpm validate:render` exits red on its known 164 lines, all on the chess pages. It ran before the last edit, the hover tip on cut-off names
- `pnpm lookups` fails: the brand ramps it reads are not in kol-framework's `kol-brand-color.css`
- ⌘K does nothing in the showcase while a text field has focus
- `pnpm picture:families` took 10 minutes as a plan step; it is the user's to run, never an agent's

## Next Steps
1. His look at Folio: `pnpm folio`, `http://localhost:5217/`
