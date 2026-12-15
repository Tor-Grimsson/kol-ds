---
component: MediaTile
source: kol-fxr/src/typelab/TypeScreen.jsx#L833
staged: 2026-12-03
status: draft
deps: [MediaTile]
---

# MediaTileNameInsideColumn

`MediaTile variant="pick" nameInside`: the caption under the picture, not beside it (plan 90 gap 5, the type lab's glyph tile did not fit). From kol-fxr plan 90 § 4.9: what the 11 returns of 2026-12-03 did not fit, read on kol-component 0.402.0 and kol-theme 0.246.0.

## Purpose
The type lab's glyph grid: a tile holding a glyph with its name under it, inside the one box.

## KOL today
With `nameInside` (0.402.0) the picture's box is a centred row, so the caption sits beside the glyph and squeezes it.

## The ask
Under `nameInside` the box is a column: the picture, then the caption under it, both centred.

## Why
Every control in fxr is KOL's (his ruling, 2026-12-03); nothing is forced with overrides.

## Recreation notes
- Acceptance: `<MediaTile variant="pick" nameInside name="A">` with a glyph as its picture draws the glyph above the caption, the glyph at its own size.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.403.0 (not yet published): under `nameInside` the picture's box is a centred column, 4 apart (`flex-col items-center justify-center gap-1`), the picture at its own size, the caption under it. Measured on `<MediaTile variant="pick" nameInside name="A">` with a 24 glyph: flex-direction column, glyph 16 by 24 (its own size), above the caption, both centred on x 870, in default and kolbox, light and dark. The caption-only tile (`name="Ag"`, no picture) draws as before.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.403.0

MediaTile nameInside is a centred column: the glyph above its caption, both on one x. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.403.0 and kol-theme 0.247.0.

