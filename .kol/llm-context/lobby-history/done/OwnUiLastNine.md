# The last nine parts fxr still draws itself

**Staged:** 2026-12-31, from a kol-fxr session, on his word ("you can file all of it, include photos and im talking to DS")
**From:** kol-fxr plan 125, the count in `docs/documentation/00-overview/03-ui-fxr-still-draws.md`. He takes this up with KOL himself.
**Pictures:** `lobby/_assets/OwnUiLastNine-01` to `-04`. Five parts have none: the session could not reach them on screen (said under each).

---

## Editor

### 1. Pages and Layers row inset
- Pictures 01 (fxr) and 02 (Figma). Figma's rail: Pages rows sit 8 in from the rail's edges; Layer rows run the full width with 8 inside.
- fxr gets it with two rules of its own in `src/editor/kolbox.css` 91 and 93, on `[data-rail-section="Pages"] > div` and `[data-rail-section="Layers"] > div`.
- Ask: a setting on a rail section for its rows' side space, or `LeftRail variant="editor"` doing it itself.

## Labs

### 2. Start picker rows
- No picture: the card opens on a phone with an empty stage only.
- `src/editor/app/LabsStartPicker.jsx` 16: each row is a `Button` stretched to the card's width with `justify-between!`, the same icon at both ends.
- KOL has `OptionRow as="button" icon trailing`. fxr can swap; said here so KOL knows the look changes to its list row.

### 3. Paragraph glyph buttons
- No picture: shown only on a Para Type glyph preset.
- `src/editor/pages/Labs.jsx` 67: `ButtonGroup wrap` with `gap-1!`, 4 between buttons where KOL's is 8.
- fxr can drop the class. Ask only if 4 is wanted: a `gap` on `ButtonGroup`.

### 4. A frame's fill shows past the picture
- No picture: it is a line under 1 px at the frame's edge.
- `CanvasFrame`'s fill shows where a canvas ends a part of a pixel short of its frame. fxr cuts 1 px off with `clip-path` in `src/editor/labs/Stage.jsx` 238 and `src/editor/pages/Randomiser.jsx` 201.
- Ask: `CanvasFrame` does not let its fill show past what is in it. Asked before as the 1 px line, with no answer.

### 5. Values above a finger
- No picture: it shows while a finger is held on the phone stage.
- `src/editor/labs/Stage.jsx` 242: a small card that follows the finger, above it, with one or two rows of a name and a value; 12 px corners, 14 px text, kept inside the screen.
- Ask: KOL's part for it: `at { x, y }`, `rows [[label, value]]`.

## Type

### 6. Metric line names
- Picture 03. `src/typelab/views/Editor.jsx` 367: an SVG `text` at the right end of each guide line, "Ascender 781", in the line's own colour.
- KOL has `FrameLine` for the line. Nothing names it.
- Ask: a label on `FrameLine` (`label`, at the end, in the line's colour), or `OverlayTag` made public.

### 7. Handle name in Tune
- Picture 04 is the board with its handles; the name shows beside a handle under the pointer (not caught in the picture).
- `src/tune/Rules.jsx` 125: an SVG `text` 12 right and 10 over the handle, 11 px at any zoom, in the construction ink.
- KOL's `OverlayMark` draws the handle. `OverlayTag` is private.
- Ask: `OverlayMark label`, or `OverlayTag` public.

### 8. Logo board tooltip
- No picture: it is the browser's own tooltip.
- `src/tune/Board.jsx` 254: a `label` with `title="Choose a logo: an SVG or a black and white image"`.
- KOL has `Tooltip asChild label`. fxr can swap.

### 9. Rail sections inside the Tune popover
- No picture: the session did not get the popover open in Type.
- `src/typelab/TunePopover.jsx` 16: the sections are `RailTweaks`' own, set in `PopoverEffect`'s foot. fxr hides their dividing line with `[&_.kol-section--rail]:before:hidden`.
- Ask: `RailTweaks line={false}`, as `LabeledControlSection` has.

## Definition of done

- [ ] Each of the nine has an answer: shipped with its version, fxr swaps it itself, or not, with the reason

## ✅ RESOLUTION: 2026-12-31

Shipped in kol-component 0.491.0. Each of the nine:

1. Pages and Layers row inset: shipped. `LeftRail`'s Layers rows run the whole width with 8 inside; Pages rows were 8 in already. Measured in a 240 rail: Pages 224 from 8, Layers 240 from 0. fxr's two rules in `kolbox.css` 91 and 93 come out; with them in, Pages rows stand at 0 and are 232 wide.
2. Start picker rows: fxr swaps to `OptionRow as="button" icon trailing`.
3. Paragraph glyph buttons: fxr drops `gap-1!` and takes `ButtonGroup`'s 8. No `gap` prop: nobody asked for 4.
4. A frame's fill past the picture: shipped. `CanvasFrame`'s fill ends one screen pixel inside the frame. A host that scales the frame sets `--kol-canvas-zoom` to its zoom. Measured at 300.5 wide: 0 pixels of the fill outside the picture. fxr's two `clip-path` rules come out.
5. Values above a finger: shipped as `PointReadout`: `at { x, y }`, `rows [[name, value]]`, `gap` (32), `edge` (8). 12 corners, 14 text, whole inside the screen at each edge.
6. Metric line names: shipped. `ConstructionFrameLine label`, at the line's end in the line's colour, 11 high at any zoom; `at` for a line given as `d`.
7. Handle name in Tune: shipped. `OverlayMark label`, 12 right and 10 over the centre, 11 high at zoom 0.5 and 2, in the text colour of its place. `OverlayTag` is exported too.
8. Logo board tooltip: fxr swaps to `Tooltip asChild label`.
9. Rail sections in the Tune popover: shipped. `RailTweaks line={false}`.
