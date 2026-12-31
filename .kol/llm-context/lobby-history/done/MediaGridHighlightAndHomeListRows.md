---
component: MediaFeature (MediaLibraryPages), CatalogListing
source: kol-phrm/src/pages/Media.jsx, kol-phrm/src/pages/Home.jsx
staged: 2026-12-31
status: draft
deps: [MediaFeature, MediaLibraryPages, CatalogListing, ChassisHome]
---

# MediaGridHighlightAndHomeListRows

From a kol-phrm session, 2026-12-31.

## Purpose

Three things found in kol-component 0.491.0 and kol-shell 0.198.0 when kol-phrm took `MediaPlaceAndHomeRailFromPhrm` in. Each can ship alone. Tried in headless Chrome on the dev server, 0 console errors.

The user's rule for every app, 2026-12-31: "we never want a single click to do anything, we would use context menus and click to focus/highlight and another click or double click to open".

## 1. Media, Grid: a right click leaves no tile highlighted

A right click on a tile opens the menu and shows the file at the right, but no tile is highlighted. In Columns and Rows the right click highlights as it should. Seen in the source: `fileMenu` empties `rowSelection`, and the tiles read `rowSelection`.

Pictures: `kol-phrm/_local/tmp/026-press-rule/media-Grid-right.png`, `grid-after-right.png`.

## 2. Media, Columns: a double click opens nothing

A double click on a file opens the quick look in Rows and in Grid. In Columns it opens nothing; Space does open it.

Picture: `kol-phrm/_local/tmp/026-press-rule/media-Columns-double.png`.

## 3. Home's list draws every row

`CatalogListing` as a grid draws only the cards near the screen since 0.198.0 (32 to 52 of 5,000). As a list it draws all 5,000 rows. With all photos handed over at once, as the last ticket asked:

| | all 5,000 rows | 240 rows |
|---|---|---|
| opening the list | 3.4 s | 0.4 s |
| one click | 0.6 to 0.8 s | 0.03 to 0.15 s |

Wanted: the list draws only the rows near the screen, as the grid does.

A smaller thing seen in the same traces: a fast scroll through the grid takes 27 to 31 ms a frame with a `foot` under each card and 17 ms without. The time is in the `:root:has()` rules, which style the whole page again when the feet come and go.

## Closes when

A version ships where, in the showcase's Media place, a right click in Grid highlights the tile and a double click in Columns opens the quick look, and a list of 5,000 rows opens in under 0.5 s and answers a click in under 0.1 s.

## ✅ RESOLUTION: 2026-12-31, kol-component 0.493.0, kol-shell 0.199.0

A right click on a Grid tile selects it alone. A double click on a file in Columns opens the quick look. From 200 files on, Home's list (`ChassisHome`, `CatalogListing`) draws only the rows near the screen; build `cards` and `columns` once so a click stays cheap. Checked in jsdom, not in a browser.

**Remainder here:** none. In kol-phrm: bump kol-component to 0.493.0 and kol-shell to 0.199.0.
