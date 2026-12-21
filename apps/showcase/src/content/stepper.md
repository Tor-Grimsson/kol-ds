---
aka: [QuantityInput, Quantity Input, Fixed List, Stepper Fixed List]
title: Stepper
kind: control
description: A number, or a list, with a button on each side to step through it.
related: [Input, InputGroup]
source: packages/component/src/molecules/Stepper.jsx
parts:
  - Stepper
examples:
  - basic
  - unit
  - options
  - quantity
tags:
  - domain/components
---

```jsx
import { Stepper } from '@kolkrabbi/kol-component'

<Stepper value={n} onChange={(e) => setN(e.target.value)} min={0} max={10} />
```

It is made with InputGroup. For an amount, give it `icons={['minus', 'plus']}`. Where there is little room, such as a tool's rail, use Input with `stepper`: small up and down arrows inside the field.
