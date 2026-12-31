---
component: DropZone
source: kol-phrm/src/parts/DropZone.jsx#L1-L25
staged: 2026-12-31
status: draft
deps: []
---

# DropZone

## Purpose

A place to drop files from the computer on. While files are held over it, a frame and one line say what a drop does. It wraps what is already there: a grid, a canvas, a window's body.

kol-phrm uses it in three places: over the library ("Drop to import"), over the open photo ("Drop to open") and in the Import window ("Drop to add").

## Who else would use it

KOL has no such part, and the same handlers are written by hand in other places (read 2026-12-31):

| Where | What it does while a file is over it |
|---|---|
| kol-fxr `src/editor/compose/CanvasArea.jsx`, a picture or video on the canvas | Nothing is shown |
| kol-fxr `src/editor/labs/Params.jsx`, `PicturePick` | Nothing is shown |
| kol-fxr `src/tune/Board.jsx`, a logo on the board | Nothing is shown |
| KOL `VariableLoader` | The ground turns to the field color |

`ColumnBrowser` and `MediaLibrary` take files on one folder or column (`onDropFiles`). That is another job and stays as it is.

## Anatomy

```
div, relative, takes the drag
  children
  while files are over it:
    div, 16 in from every edge, no pointer events
      span, the label on a floating chip in the middle
```

## Variants

None.

## Props

| prop | type | default | controls |
|---|---|---|---|
| `label` | string | none | The line that says what a drop does |
| `onDrop` | `(dataTransfer) => void` | none | Called with the drop's `DataTransfer`. Without it the part draws its children and takes nothing |
| `className` | string | `''` | Its place and size |
| `children` | node | none | What it lies over |

It hands over the `DataTransfer` and not a list of files, because a dropped folder can only be read from its `items`, and only during the event.

## Styling

- Root: `relative`, then `className`.
- Frame: `pointer-events-none absolute inset-4 z-10 flex items-center justify-center rounded-(--kol-radius-12) bg-(--kol-fg-08) shadow-[inset_0_0_0_1px_var(--kol-accent-primary)]`.
- Label: `kol-ui-section rounded-(--kol-radius-12) bg-surface-secondary px-4 py-2 text-surface-on-primary shadow-(--kol-shadow-float)`.
- App-specific bits to drop: none.

## States & interactions

- Rest: only the children are seen.
- Files over it: the frame and the label. Only a drag whose `types` hold `Files` counts, so a layer or a row dragged inside the app does nothing.
- Leaving: the frame goes when the pointer leaves the root. A move onto a child does not count as leaving (`currentTarget.contains(relatedTarget)`), so it does not blink.
- Drop: the frame goes and `onDrop` is called.
- No `onDrop`: no drop target, as while an import runs.

A drop has no keyboard form. The app keeps a button that opens the file picker beside it.

## Dependencies

None.

## Recreation notes

- Molecule in kol-component. The type goes in the part's own rule in kol-theme, not as `kol-ui-section` on the element.
- `VariableLoader` could stand on it. fxr's canvas puts the picture where it was dropped, so it needs the place of the drop too: the event as a second argument of `onDrop` gives it.

## Definition of done

- [ ] `DropZone` is exported from kol-component with the four props above
- [ ] Files held over it show the frame and the label, and a drag from inside the app shows nothing
- [ ] Moving over its children does not make the frame blink

## ✅ RESOLUTION: 2026-12-31

`DropZone` is new: a frame and one line over its children while files are held over it, and nothing for any other drag. Seen in the showcase: a text drag shows nothing, a file drag shows the frame and "Drop to import".

Shipped in kol-component 0.485.0, kol-theme 0.319.0.
