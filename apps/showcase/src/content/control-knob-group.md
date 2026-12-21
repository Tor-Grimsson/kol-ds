---
title: ControlKnobGroup
description: A ControlKnob with marks around it, or a ring that shows its value or a range.
related: [ControlKnob, ControlGroup, ControlSliderGroup]
source: packages/hardware/src/value/ControlKnobGroup.jsx
parts:
  - ControlKnobGroup
examples:
  - basic
  - range
  - group
tags:
  - domain/components
---

```jsx
import { ControlKnobGroup } from '@kolkrabbi/kol-hardware'

<ControlKnobGroup variant="flat" size="lg" scale="ticks" aria-label="Amount" value={amount} onChange={setAmount} />
```

It takes every prop of ControlKnob. `scale` is `ticks`, `numbers` or `led`; `marks`, `ends`, `side`, `ring` and `endless` shape them. With `range`, two points on the ring set a part of its turn.
