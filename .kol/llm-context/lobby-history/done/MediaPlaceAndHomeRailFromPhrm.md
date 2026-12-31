---
component: MediaLibraryBrowse (MediaFeature), CatalogListing, HomeRail
source: kol-phrm/src/pages/Media.jsx, kol-phrm/src/pages/Home.jsx
staged: 2026-12-31
status: draft
deps: [MediaFeature, MediaLibraryPages, CatalogListing, ContentCard, HomeRail]
---

# MediaPlaceAndHomeRailFromPhrm

## Purpose

kol-phrm stands on `ChassisHome` and has `MediaFeature` as a place. Five things found while it was built, in kol-component 0.487.0 and kol-shell 0.196.0. Each can ship alone.

The user's rule for every app, 2026-12-31: "we never want a single click to do anything, we would use context menus and click to focus/highlight and another click or double click to open".

## 1. A right click highlights

In Media a right click on a file opens the menu and leaves the highlight on another file. `CatalogListing` already does it right: a right click on a file that is not selected selects it first.

## 2. The words of the Insert row

`onInsert` draws a row named Insert, with a plus. In kol-phrm that row opens the picture in Develop.

| part | prop | type | default | controls |
|---|---|---|---|---|
| `MediaFeature`, `MediaLibrary` | `insertLabel` | text | `Insert` | The row's name |
| `MediaFeature`, `MediaLibrary` | `insertIcon` | icon name | `plus` | The row's icon |

## 3. The Insert row calls `window.close()`

`MediaLibraryPages.jsx`, the context menu: `row('insert', 'plus', 'Insert', () => { onInsert(insFile); close() })`. No `close` is in reach there, so the browser's own `window.close` runs.

## 4. Home's grid with thousands of cards

`CatalogListing` draws every card, and every card again on each click. With 5,000 photos kol-phrm hands over 240 at a time as he scrolls. Measured on the dev server: a frame takes about 15 ms with 1,200 cards and 32 ms with all of them, and more cards pause it for up to 0.7 s. Wanted: a card that did not change is not drawn again, and only the cards near the screen are.

## 5. A rail row's button covers its count

In `HomeRail` a row with both `count` and `action` shows its button on hover on top of the number. Wanted: the number gives way while the button shows.

## Closes when

A version ships where the first three hold in the showcase's Media place, a grid of 5,000 cards scrolls under 16 ms a frame, and a rail row shows its number or its button, never both.

## ✅ RESOLUTION: 2026-12-31

Shipped in kol-component 0.491.0 and kol-shell 0.198.0.

1. A right click on a file in Media highlights it before the menu opens, in the columns, the list and the grid.
2. `insertLabel` (`Insert`) and `insertIcon` (`plus`) on `MediaFeature` and `MediaLibrary`.
3. The Insert row closes the menu alone; `window.close` was called 0 times in three presses.
4. `CatalogListing` and `ChassisHome`: from 200 cards on, only the rows near the screen are drawn. With 5,000 cards 36 to 60 are drawn, a draw takes 2.8 ms (6.4 at most) on the dev server, and a click draws 1 or 2 cards again. The second half needs the host to keep its card objects: build `cards` once (`useMemo`), not on every render. The rows are taken to be one height.
5. A `HomeRail` row's count is hidden while its `action` button shows, on hover, on focus and while the row is selected.
