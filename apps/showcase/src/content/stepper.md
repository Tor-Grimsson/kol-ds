---
aka: [QuantityInput, Quantity Input]
title: Stepper
kind: control
description: A number with small arrows to step it up and down.
related: [Input]
source: packages/component/src/molecules/Stepper.jsx
parts:
  - Stepper
  - QuantityInput
examples:
  - basic
  - unit
  - options
  - inline
  - quantity
tags:
  - domain/components
---

```jsx
import { Stepper } from '@kolkrabbi/kol-component'

<Stepper value={n} onChange={(e) => setN(e.target.value)} min={0} max={10} />
```

Use it where there is little room, such as a tool's rail. In a form, a QuantityInput is easier to press.
