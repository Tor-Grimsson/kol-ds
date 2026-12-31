---
aka: [Input Group, InputMode, Input Mode, DropdownStepper, MenuDropdown Stepper, RailFieldMode, Rail Field Mode, FieldPair, Field Pair, RowPickGroup, Row Pick Group]
title: InputGroup
kind: control
description: Inputs and Buttons that belong together.
was: [InputMode, DropdownStepper]
related: [Input, Stepper, Swatch]
source: packages/component/src/molecules/InputGroup.jsx
parts:
  - InputGroup
  - RowPickGroup
examples:
  - basic
  - linked
  - button
  - menu
  - steps
  - field-pair
  - field-pair-own
  - row-pick-group
  - row-pick-reference
tags:
  - domain/components
---

```jsx
import { Input, InputGroup } from '@kolkrabbi/kol-component'

<InputGroup aria-label="Fill">
  <Input size="md" aria-label="Color" value={color} onCommit={setColor} />
  <Input size="md" aria-label="Opacity" suffix="%" value={opacity} onCommit={setOpacity} />
</InputGroup>
```

Joined, the parts share one line: grey on hover, blue while typing in any of them. Linked, two fields stand apart with a bridge between them while `link` is on, and each keeps its own line. Give every part the same `size` as the group. Text or a button inside one field is Input's `slotRight`.

## A row that is picked and put in order

`FieldPair align="start"` stands its cells at the row's top and centres `trailing` on a field of the row's `size`. It is for a row whose first cell is taller than a field, as the auto layout row: the nine-dot box, with the gap and its settings icon level with the box's top.

`FieldPair`, an export row, takes three props, and draws nothing of them until one is passed.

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
<FieldPair selected={picked === r.id} onSelect={() => setPicked(r.id)} grip={grip(i, `Reorder export ${i + 1}`)} first={scale} second={format} />
```

`onMove(by)` is the arrow keys on the handle, one row up or down. `drop` draws the line where the dragged row would land, and `dragging` dims the row in the hand. Hold the picked row's id in your own state.

Two rows that belong together, as an export setting on two lines, go in a `RowPickGroup`. It takes the same three props, and the rows in it take none: one wash stands behind both, a press between them picks them too, and the handle drags them as one. The sort counts the group as one row.

```jsx
<RowPickGroup selected={picked === r.id} onSelect={() => setPicked(r.id)} grip={grip(i, `Reorder export ${i + 1}`)}>
  <FieldPair first={scale} second={format} trailing={remove} />
  <FieldPair first={suffix} second={quality} />
</RowPickGroup>
```
