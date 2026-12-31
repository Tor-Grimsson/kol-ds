---
title: Swatch
description: A square of one colour.
was: [ColorSwatch]
related: [PickerFill, Eyedropper, SwatchStack]
source: packages/component/src/molecules/Swatch.jsx
parts:
  - Swatch
examples:
  - basic
  - size
  - radius
  - variant
  - show-transparent
  - color-input-row
  - color-input-row-sort
  - color-input-row-paint
  - color-ramp
  - swatch-grid
  - swatch-tile
  - swatch-caption
tags:
  - domain/components
---

```jsx
import { Swatch } from '@kolkrabbi/kol-component'

<Swatch hex="#49A0A2" selected={on} onClick={pick} />
```

With `onClick` it is a button; without, a picture of the colour.

## A row that is picked and put in order

`ColorInputRow`, a fill or a stroke row, takes three props, and draws nothing of them until one is passed.

| Prop | What it does |
|---|---|
| `selected` | A wash behind the row, out to the rail section's edges |
| `onSelect` | Called on a press anywhere on the row |
| `grip` | A handle at the row's left, seen on hover and on focus. `{ label, onPointerDown, onMove, dragging, drop }` |

`grip` is made with `usePointerSort`. Put a ref on the box round the rows; every row that can be picked carries `data-pick-row`.

```jsx
const moved = (list, from, to) => { const next = [...list]; next.splice(to, 0, next.splice(from, 1)[0]); return next }
const box = useRef(null)
const move = (from, to) => { if (to >= 0 && to < rows.length) setRows((list) => moved(list, from, to)) }
const { drag, startDrag } = usePointerSort(move)
const grip = (i, label) => ({
  label,
  onPointerDown: (e) => startDrag(e, i, box.current.querySelectorAll('[data-pick-row]')),
  onMove: (by) => move(i, i + by),
  dragging: drag?.from === i,
  drop: drag && drag.over === i && drag.over !== drag.from ? (drag.over > drag.from ? 'after' : 'before') : undefined,
})
```

```jsx
<ColorInputRow variant="joined" selected={picked === r.id} onSelect={() => setPicked(r.id)} grip={grip(i, `Reorder fill ${i + 1}`)} />
```

`onMove(by)` is the arrow keys on the handle, one row up or down. `drop` draws the line where the dragged row would land, and `dragging` dims the row in the hand. Hold the picked row's id in your own state.

## A paint that is not a colour

A picture, a gradient, a pattern or a shader is the same row as a hex. Hand `ColorInputRow variant="joined"` a `paint`:

| Key | What it is |
|---|---|
| `name` | The word where the hex stands: "Image", "Linear", the pattern's name |
| `swatch` | The small picture's style, such as `{ backgroundImage }` |
| `kind` | The paint's kind, for the field's name to a screen reader |
| `row` | The value of the row's `data-fill-row` |

The name is pressed and calls `onSwatch`; `lit` rings the field while its picker is open. `opacity`, `onOpacity`, `actions`, `columns`, `selected`, `onSelect` and `grip` work as on a hex row. `RailPaintField` draws this row.
