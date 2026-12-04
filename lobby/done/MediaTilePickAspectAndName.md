---
component: MediaTile
source: kol-fxr/src/deck/DeckScreen.jsx
staged: 2026-12-03
status: draft
deps: [MediaTile]
---

# MediaTilePickAspectAndName

`MediaTile variant="pick"`: an aspect, an accessible name, rest props, a two-line caption, a caption inside the tile (plan 90 gap 5, seven tiles did not fit). From kol-fxr plan 90 § 4.9: what the 17 returns of 2026-12-03 did not fit, read on kol-component 0.399.0 and kol-theme 0.243.0.

## Purpose
Five of fxr's twelve picture tiles swapped to the pick tile; seven could not.

## KOL today
The pick tile always puts the picture in a square and takes no `aria-label`, `title` or `data-*`; its caption is one line, under the picture.

## The ask
`aspect` (fxr needs 16/9 and 3/2 beside the square); `aria-label` and rest props landing on the button; a caption of two lines; a form with the caption inside the tile (the type lab's 40 square glyph tile). Places: `src/deck/DeckScreen.jsx` (two, 16:9, named "Slide N" while the caption reads "N"), `src/editor/labs/LineSwellLabs.jsx`, `src/editor/shell/lineSwell/LineSwellSettings.jsx`, `src/editor/shell/lineSwell/WindowLineSwell.jsx` (3:2, the first two with two-line captions), `src/tune/TunePanel.jsx` (3:2, named by aria-label, no caption), `src/typelab/TypeScreen.jsx` (40 square, caption inside).

## Why
A swap never crops a picture or renames a control.

## Recreation notes
- Acceptance: `<MediaTile variant="pick" aspect="16/9" aria-label="Slide 3">` draws a 16:9 picture and is named "Slide 3".
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.402.0. The pick tile takes `aspect` (a CSS ratio, default '1/1'), `nameWrap` (up to two lines), `nameInside` (the caption centred in the picture's box, nothing under it) and rest props on its button. Measured: `<MediaTile variant="pick" aspect="16/9" aria-label="Slide 3">` draws a 1.778 picture and is named "Slide 3"; the wrapped caption runs two lines; the 40 glyph tile holds its caption inside. All four themes.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.402.0

MediaTile pick takes aspect, nameWrap, nameInside, and rest props land on the button (aria-label names it). Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.402.0 and kol-theme 0.246.0.

