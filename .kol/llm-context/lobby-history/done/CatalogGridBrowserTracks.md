---
component: CatalogGrid
source: kol-fxr/src/editor/layout/CatalogGrid.jsx
staged: 2026-12-09
status: draft
deps: [CatalogGrid]
---

# CatalogGridBrowserTracks

`CatalogGrid browser`: the cards' narrowest track, 240 in KOL, 250 in fxr (his call). From kol-fxr ticket ForksBackToKol (plan-2026-12-08-ds-owns-the-ui 1.4): fxr's copy of `CatalogGrid` goes back to KOL's, and this is what KOL's lacks. Read on kol-component 0.416.0, kol-shell 0.144.0, kol-theme 0.265.0.

## KOL today
The browser grid's tracks are `minmax(240px,1fr)` (kol-shell `CatalogGrid.jsx:66`).

## fxr's copy
fxr's copy uses `minmax(250px,1fr)` (`src/editor/layout/CatalogGrid.jsx:8`), from plan 94 1.2: Figma's page shows four cards a row at 1680 wide (310.75 each), where 240 gave five. This is a look, not a missing feature: **his call** which number the browser grid takes. fxr's value is not the answer by default.

**His call:** this ticket is a look, not a missing feature. Ask him; fxr's value is not the answer.

## Done when
His ruling recorded here; the browser grid's minimum track is the number he rules, read in the browser at 1680 wide on Home (cards a row and each card's width).

## Return
fxr imports `CatalogGrid` from KOL at that version and retires `src/editor/layout/CatalogGrid.jsx` to `_local/retired/`; ForksBackToKol in fxr closes when all eleven have returned.


## ✅ RESOLUTION — 2026-12-09 · kol-shell 0.146.0

His go 2026-12-09: the browser grid's tracks are no narrower than 250 (was 240), four cards a row at 1680, as Figma's file browser. fxr imports KOL's `CatalogGrid` and retired its copy. fxr measured Home at 1680: 4 cards a row, each 319 wide, gap 32, padding 34.

**Remainder here:** none
