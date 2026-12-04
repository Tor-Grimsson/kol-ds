---
component: ToolRailSlot
source: kol-fxr/src/editor/ui/TileButton.jsx#L21
staged: 2026-12-03
status: draft
deps: [ToolRailSlot]
---

# ToolRailSlotFilledAndGlyphSize

`ToolRailSlot`: a filled ground, a joined side and a glyph size (plan 90 gap 4, the phone landing's tile did not fit). From kol-fxr plan 90 § 4.9: what the 11 returns of 2026-12-03 did not fit, read on kol-component 0.402.0 and kol-theme 0.246.0.

## Purpose
fxr's `TileButton` is the 32 tile beside the split button on the phone landing, over a picture.

## KOL today
`ToolRailSlot` (0.401.0) has no fill at rest, no side that joins a neighbour, and its glyph is fixed at 22; the landing's tiles draw 18 and 12 glyphs on a filled ground, one joined to its neighbour.

## The ask
`filled` (the field fill at rest, as `ButtonSplit filled`), `iconSize`, and a way to square the side that meets a neighbour.

## Why
Every control in fxr is KOL's (his ruling, 2026-12-03); nothing is forced with overrides.

## Recreation notes
- Acceptance: A filled slot with an 18 glyph beside `ButtonSplit variant="action" filled` reads as one row of the same tiles.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.403.0 and kol-theme 0.247.0 (not yet published). `ToolRailSlot` takes `filled` (the field fill at rest, the strong field on hover, as `ButtonSplit filled`: unset oq-08 and oq-16, kolbox `--kol-ui-field` and `--kol-ui-field-strong`), `iconSize` (22 unset), `variant="action"` (the split's corners, 5, via `--kol-btn-split-radius`; `tool` unset keeps the dock's 4) and `join` (`left` or `right`: the side that meets a neighbour, squared). Note `join` names the side that MEETS the neighbour, the reverse of fxr's TileButton `join` (which names the side that keeps its corners): TileButton `join="left"` is `join="right"` here. Measured in the ToolRail dock preview beside `ButtonSplit iconOnly variant="action" iconSize={18} filled`: slot 32 by 32, glyph 18 (arrows 12), radius 5, the pair 1 apart with the inner corners 0; the slot's fill equals the split's in all four (kolbox dark rgb 255 at 0.06, light the kolbox ink at 0.08, default the oq-08 step).

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.403.0

ToolRailSlot takes filled, iconSize, variant="action" (radius 5, matching ButtonSplit action) and join. Note: join names the side that meets the neighbour, the reverse of your TileButton (its join="left" is join="right" here). Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.403.0 and kol-theme 0.247.0.

