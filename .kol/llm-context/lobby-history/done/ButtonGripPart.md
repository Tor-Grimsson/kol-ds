---
component: ButtonGrip
source: kol-fxr/src/editor/labs/Parts.jsx#L26-L40
staged: 2026-12-03
status: draft
deps: [IconLoader, usePointerSort]
---

# ButtonGripPart

The drag grip as its own part: the handle a row is reordered by, with its keys. From kol-fxr plan 90 § 1.3 (gap 16); his answer: the grip stands.

## Purpose
fxr's labs step rows (and any reorderable list outside `StepList`) need the same grip `StepList` draws: a handle you drag, with up and down keys.

## Why (fxr places)
- `src/editor/labs/Parts.jsx:26-40`: a `span draggable role="button" tabIndex=0 aria-label="Reorder step N"`, 20 wide by the row's 24, `cursor-grab`, muted, a 12 `grip-vertical` glyph; the press does not select the row (`stopPropagation`); HTML drag and drop with `text/kolbox-step`; ArrowUp and ArrowDown move the row by one.

## KOL today (0.395.0)
- `packages/component/src/molecules/StepList.jsx:76-85`: the grip is a `button` inside each row (`drag-handle` at 12, oq-48, `cursor-grab touch-none`), driven by `usePointerSort` (`hooks/usePointerSort.js:17`), which is not exported; no keys on the grip (StepList offers `reorder="arrows"` buttons instead, lines 86-91).
- Nothing in `index.js` exports a grip.

## Anatomy
A button with the grip glyph.

## Variants
None.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `label` | string | | its name ("Reorder step 3") |
| `onPointerDown` | handler | | the host starts its drag (with `usePointerSort`, exported beside it) |
| `onMove` | `(delta: -1 or 1) => void` | | ArrowUp and ArrowDown |
| `size` | the control ladder | `'xs'` | the box; the glyph 12 |

## Styling
- 20 wide by the row's height, the 12 `drag-handle` glyph in oq-48 (kolbox muted oq-64), `cursor-grab`, `touch-none`, no ground; the accent focus line 1 px.
- Drop on recreation: fxr's `grip-vertical` name if `drag-handle` is KOL's glyph for it (one glyph).

## States & interactions
rest, hover (the ink), focus, grabbing (`cursor-grabbing`). A press never selects the host row.

## Dependencies
IconLoader; `usePointerSort` exported for hosts (StepList keeps using it).

## Recreation notes
- `StepList` then renders `ButtonGrip`, so there is one grip.
- Acceptance: `<ButtonGrip label="Reorder step 1" onMove={fn}/>` is a `button` named so; ArrowDown calls `fn(1)`; StepList's rows render it.

## Built

2026-12-03, kol-component 0.396.0 / kol-theme 0.241.0 (unpublished). New export `ButtonGrip` (packages/component/src/atoms/ButtonGrip.jsx) and `usePointerSort` exported beside it; StepList's grip is now ButtonGrip (ArrowUp and ArrowDown move the row). kolbox ink `--kol-button-grip-ink` oq-64. Checked: a `button` named "Reorder step 1", 20x24, ArrowDown moved the row; StepList renders 3 grips. Decided for review: `size` unset means the row's height (StepList's rows keep theirs); fxr's `grip-vertical` is KOL's `drag-handle`.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

New export ButtonGrip, and usePointerSort exported; ArrowUp and ArrowDown call onMove. StepList draws it. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.

