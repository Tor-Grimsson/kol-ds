# Five props fxr sets by hand on KOL's parts

**Staged:** 2026-12-31, from a kol-fxr session, on his word
**From:** kol-fxr plan 123, 2.4. Read in fxr's code and in kol-component 0.484.0. No new part is asked for.

---

Each of the five is a part KOL has. fxr reaches into it with a class or a CSS rule, because the part has no prop for it. Paths are in kol-fxr.

## 1. CanvasFrame: hide its edge and its ratio label

- Now: `src/editor/styles/kol-editor.css` 24 hides the frame's first `div` and its `span` in preview, by `visibility: hidden`. The comment there has waited for `showEdge` and `showLabel` since plan 17.
- Ask: two props that turn the edge and the label off.
- With it, a fault: a canvas can end a fraction of a pixel short of its frame, and the frame's fill then shows as a line. fxr clips 1 px off `[data-canvas-frame]` in `src/editor/labs/Stage.jsx` 238 and `src/editor/pages/Randomiser.jsx` 201.

## 2. FieldPair: a row sets its own columns

- Now: `FieldPair` takes two fields and, with `trailing`, a third column. The rail sets `--kol-kolbox-row-cols` for every row. fxr sets it again on single rows:
  - `src/editor/shell/properties/Typography.jsx` 47: two columns, so a text row's two fields run the full width.
  - `src/editor/shell/properties/Sections.jsx` 43: the third column `auto`, so the keyframe diamond fits beside a fill row's two icons.
- Ask: a prop for a row with no trailing column, and one for a trailing column as wide as what is in it.

## 3. TabsRow variant="track": a tighter size

- Now: `src/fx/FxScreen.jsx` 281 sets `bg-transparent!`, gap 2 and side space 6 with `!`, so six tabs fit the rail's 288. `src/editor/ui/RightRail.jsx` 15 sets side space 4 on touch, where the words are 16 and the last tab is cut at 240.
- Ask: a size under `sm`, or `fill` that holds a full row, and a track with no ground.

## 4. Rail section: no line, and a side space per section

- Now: `src/typelab/TunePopover.jsx` 16 hides `.kol-section--rail:before` and pulls the sections out by 16 with negative margins, to set them edge to edge in `PopoverEffect`'s foot. `src/editor/kolbox.css` 101 and 103 set `padding-inline` 8 on Pages' rows and 0 on Layers' rows, as Figma's rail measures.
- Ask: a rail section without its dividing line, and a side space a section sets for its own rows. If Pages 8 and Layers 0 is the rail's own rule, KOL's left rail can hold it.

## 5. TypeInfoBoxes: its box, key and number field

- Now: `src/typelab/InkBar.jsx` 8 to 21 copies `BOX`, `Key` and `Num` from `organisms/TypeInfoBoxes.jsx` class for class, to draw the nib's width, height and angle beside KOL's two boxes.
- Ask: export the three, or a third box for the nib: three numbers, a style menu and three buttons.

## Also seen

`src/fx/Stage.jsx` 137 tints the FX stage while a file is held over it. That is a fourth fxr place for `DropZone` (kol-phrm's ticket), which lists three.

## Closes when

Each of the five has its prop in a shipped version. They can ship apart.

## ✅ RESOLUTION: 2026-12-31

`CanvasFrame guides={false}` (`frameGuides={false}` on `CanvasEditor`); `FieldPair columns="own"`, through `ColorInputRow` `joined` and `RailPaintField`; `TabsRow fill` never cuts a word (six tabs in 276, 0 cut) and `EditorRightRail` fills its tabs; `LabeledControlSection line={false}` and `PopoverEffect footBleed`; `TypeInfoNib` in place of exported internals. Not answered: the 1 px fill line at a canvas edge, so fxr keeps its clip in `labs/Stage.jsx`, `Randomiser.jsx` and `OutputView.jsx`.

Shipped in kol-component 0.485.0, kol-shell 0.195.0.
