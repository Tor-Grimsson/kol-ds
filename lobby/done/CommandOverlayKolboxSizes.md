---
component: CommandOverlay
source: kol-fxr/src/editor/search/
staged: 2026-12-03
status: draft
deps: [CommandOverlay, Input, TreeRow, TabsRow]
---

# CommandOverlayKolboxSizes

`CommandOverlay` under kolbox at Figma's quick actions sizes (field 32, rows 32, type 13/22); today lg, 1.3 times that (plan 90 3.5). From kol-fxr plan 90 § 4.9: what the 17 returns of 2026-12-03 did not fit, read on kol-component 0.399.0 and kol-theme 0.243.0.

## Purpose
fxr's Cmd+K search is `CommandOverlay` (grouped build). Under kolbox it should measure as Figma's quick actions window.

## KOL today
The field is fixed at `size="lg"` and the rows at `size="lg"`, no prop for either (`CommandOverlay.jsx:604`, `:638` at 0.395.0). Measured in fxr at 1440 on 0.399.0: panel 576 wide, radius 12; field 44 tall, 12 in, type 16/22 at 500; tabs 36 tall, 11/16 at 450; row 40 tall, radius 4, 12 in at the left, type 16/22 at 450; list 320 tall.

## The ask
Under kolbox (or a `size` prop, your call), Figma's numbers, read from the live Figma editor's DOM 2026-12-03 (Cmd+K, `quick_actions--qaV2WindowInner`): panel 586 wide, radius 13; field 570 by 32, 8 in from the panel's left, top and right, radius 5, the search glyph in a 32 box, text starting 44 from the panel's left, type 13/22 at 450; tabs 24 tall, 8 under the field, radius 5, type 11/16 (550 lit, 450 else); a group's title 11/16 at 450, 16 in; a row 570 by 32, 8 in each side, radius 5, its glyph 24 at 12, its label 44 from the panel's left, type 13/22 at 450; rows 32 apart.

## Why
His words on fxr's overlay beside Figma's: "basically the text is wayy to big".

## Recreation notes
- Acceptance: At 1440 in fxr the field and rows are 32 tall and the type 13/22, each number within 1 px of the list above.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.402.0, kol-theme 0.246.0. Folio draws the grouped build under kolbox at today's lg, so both ship: `CommandOverlay size="md"` (grouped) is Figma's quick actions window, `lg` unchanged (576, field 44, rows 40 apart 42, as measured). md is `.kol-command-panel--md`: Input md re-pointed, the tabs at the track's control height, rows TreeRow lg at 32 touching. Measured under kolbox at 1440, light and dark: panel 586, radius 13; field at 8 / 8, 570 by 32, radius 5, text 44 from the panel's left at 13/22, 450; tabs 24 tall, 8 under the field, radius 5, 11/16; a title 11/16 at 450, 16 in; rows 570 by 32 at 8, radius 5, 13/22 at 450, the glyph's box at 12, the label at 44, 32 apart. Default theme the same (text at 45). The type lab's group titles keep their capitals (not in the list; text untouched).

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.402.0

CommandOverlay size="md" beside lg: under kolbox the panel 586, field and rows 32, type 13/22 at 450. lg unchanged (folio uses it). Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.402.0 and kol-theme 0.246.0.

