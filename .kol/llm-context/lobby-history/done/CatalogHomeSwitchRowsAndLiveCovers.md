---
component: CatalogHomeSwitchRowsAndLiveCovers
source: kol-hq/apps/social/src/screens/Home.jsx#L65-L74
staged: 2026-12-30
status: draft
deps: [CatalogHome, CatalogListing, BrowseControls, ContentCard, FileTable]
---

# CatalogHomeSwitchRowsAndLiveCovers

## Purpose
The chassis Home ships the row and grid switch, the grid and the rows as three separate parts, and an app has to join them. An app that does not gets a Home with one view and no warning. Two apps have also gone round the grid, because a card there cannot show a live cover.

His words, 2026-12-30: *"i see you are using chassis, but you skipped row grid? why?"* and *"isnt it packaged together? this is actually important, because we ship it as a package and i use chassis all over"*.

## What happens today
| Case | Where | What is wrong |
|---|---|---|
| No switch | `kol-hq/apps/social/src/screens/Home.jsx#L73` | `controls.onView` was not passed, so `BrowseControls` draws no switch. Nothing says one is missing |
| No rows | the same file, `#L66-L70` | `CatalogListing` draws rows only from the app's `list`. With none, `view="list"` draws nothing |
| No live cover | the same file, and `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx#L92-L101` | `CatalogListing` calls `ContentCard` with `file` only, so a cover is `file.thumb` or `file.coverSvg`. Both apps pass their own `CatalogGrid` of `ContentCard`s with `media` through the `list` slot, and set `view="list"` to get it drawn |

Monitor has both views, wired by hand: `kol-monitor/src/pages/HomePage.jsx#L211-L226`. Typelab has them too, by switching inside its `list`.

## Anatomy
No new part. `CatalogHome` over `CatalogListing`, `BrowseControls`, `ContentCard` and `FileTable`, as now.

## Variants
None new.

## Props
| prop | on | type | default | controls |
|------|----|------|---------|----------|
| the switch | `CatalogHome` | on | on | With no `controls.onView`, Home holds the view itself, draws the switch and remembers the choice. `view` is then the first view |
| `switch` (or its name) | `CatalogHome` | `boolean` | `true` | `false` is the app saying it wants one view |
| `viewKey` (or its name) | `CatalogHome` | `string` | the app's name | where the choice is remembered |
| rows by default | `CatalogHome` | | | In the list view with no `list`, a `FileTable` of the same `cards`, with the page's verbs and selection |
| `columns` | `CatalogHome` | `FileTable`'s | name, modified | the rows' columns |
| `media` | a card | `ReactNode` | none | the card's cover in place of `thumb`, as `ContentCard`'s `media`; in a row it is the row's small picture |
| `meta` | a card | `ReactNode` | none | the card's line of text, as `ContentCard`'s `meta`; in a row a column |

## Styling
None new. The switch is `BrowseControls`' own.

## States & interactions
The selection, the band, the drag and Delete hold in both views, as `CatalogListing` has them for its own grid.

## Dependencies
`FileTable` (kol-component) is read by kol-shell's `CatalogHome`.

## Recreation notes
- The example on `docs/documentation/10-products/02-chassis/01-overview.md` and in `04-compositions/29-chassis.md` step 3 shows `view="grid" cards={files}` alone. It should show the switch.
- A Home with one view and no `switch={false}` is a case for `ChassisRulesCheck`.
- When this ships, kol-hq drops social's own grid (its plan 13, phase 7.2) and Typelab can do the same.

## ✅ RESOLUTION — 2026-12-31 · kol-shell@0.193.0

CatalogHome is now ChassisHome (the old name resolves for one release). Handed cards alone it holds the view: it draws the grid and list switch, keeps the choice in localStorage under viewKey, and draws the list as a FilesList of the same cards (columns). switch={false} is one view. A card takes media and meta. A Home with its own list, no controls.onView and no switch={false} stays as it draws and warns in dev. Needs kol-component 0.477.0 and kol-theme 0.317.0.

**Remainder here:** none — kol-hq bump kol-shell to 0.193.0, kol-component to 0.477.0, kol-theme to 0.317.0; pass cards with media and drop social's own grid.

