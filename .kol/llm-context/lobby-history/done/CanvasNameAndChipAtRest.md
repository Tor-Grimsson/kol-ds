# The chip under the file title at rest, and a name over a frame

**Staged:** 2026-12-31, from a kol-fxr session, on his word (item 1 "yes"; the chip: "also notice the chip, only bg on hover")
**From:** kol-fxr plan 125. Pictures in `lobby/_assets/`: `CanvasNameAndChipAtRest-01-figma-left-rail.png`, `-02-fxr-chip-now.png`, `-03-fxr-frame-name.png`.

---

## 1. The chip has no fill at rest

- Picture 01 is Figma's: "Drafts" under the title is quiet text with no box. The fill comes on hover only.
- Picture 02 is fxr on kol-component 0.488.0: `.kol-rail-header-place` draws the field's fill at rest, in the strong ink.
- His words: "also notice the chip, only bg on hover."
- Ask: at rest no fill and the quiet ink, as picture 01; the fill (and the strong ink, if Figma's hover has it) on hover and on focus. The size stays as shipped.

## 2. A name over a frame on the canvas

- Picture 03. fxr draws it itself in `src/editor/compose/FrameChrome.jsx` 94 to 114: the frame's name above its top left corner, in the accent while the frame is picked; a double click turns it into a field (Enter keeps, Escape drops, the text is selected on focus); an empty name shows "Frame" or "Canvas".
- KOL has `SelectionOverlay` with a label for the size, and keeps `OverlayTag` private. Nothing draws a name that can be renamed.
- Ask: KOL's part for that name: `name`, `picked`, `placeholder`, `onRename(text)`, set above a box at any zoom at one size on the screen.

## Definition of done

- [ ] The chip at rest is text alone; fxr changes nothing but the version
- [ ] fxr hands a frame's name and `onRename` to KOL's part and drops its own div and input

## ✅ RESOLUTION: 2026-12-31

Shipped in kol-component 0.489.0 and kol-theme 0.322.0.

1. The chip at rest is text alone, in the quiet ink. The fill and the strong ink come on hover and on focus. The size is as shipped. Measured: no ground at rest, the field's ground on hover.
2. `OverlayName`: `name`, `picked`, `placeholder` (default "Frame"), `onRename(text)`, `x`, `y` (the box's top left in the layer) and `scale` (the layer's zoom). The look is fxr's: 10 on 14, weight 500, 22 above the corner, in the accent while picked or renamed. Seen in the showcase, `/components/selection-overlay`, "A name over the box": a double click renames, Enter keeps, Escape drops, an empty name shows "Frame".

fxr's own: the hover of the frame (pass `picked` while hovered too if the accent is wanted then), the turn of a rotated frame (put `OverlayName` in the frame's turned div with `x` and `y` 0), and `onPointerEnter` and `onPointerLeave`, which pass through.
