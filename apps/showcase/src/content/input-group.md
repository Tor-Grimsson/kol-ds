---
aka: [Input Group, InputMode, Input Mode, DropdownStepper, MenuDropdown Stepper, RailFieldMode, Rail Field Mode, FieldPair, Field Pair]
title: InputGroup
kind: control
description: Inputs and Buttons that belong together.
was: [InputMode, DropdownStepper]
related: [Input, Stepper, Swatch]
source: packages/component/src/molecules/InputGroup.jsx
parts:
  - InputGroup
examples:
  - basic
  - linked
  - button
  - menu
  - steps
  - field-pair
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
