---
title: FunctionPlot
description: A function drawn over one loop, with a cursor where the loop is now.
related: [ControlKnob, XYPad]
source: packages/component/src/atoms/FunctionPlot.jsx
parts:
  - FunctionPlot
examples:
  - basic
  - samples
  - no-labels
tags:
  - domain/components
---

```jsx
import { FunctionPlot } from '@kolkrabbi/kol-component'

<FunctionPlot fn={(u) => Math.sin(u * Math.PI * 2)} cursor={phase} />
```

It shows what a formula does over time, beside the field it is written in. It only draws; give it a new `cursor` each frame to move the dot.
