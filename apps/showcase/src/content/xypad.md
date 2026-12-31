---
title: XYPad
description: Drag one point to set two values.
related: [ControlKnob, LightPad]
source: packages/component/src/atoms/XYPad.jsx
parts:
  - XYPad
examples:
  - basic
  - range
tags:
  - domain/components
---

```jsx
import { XYPad } from '@kolkrabbi/kol-component'

<XYPad xValue={wdth} yValue={wght} xMin={50} xMax={200} yMin={100} yMax={900} onChange={(x, y) => setAxes(x, y)} />
```

Use it where two values belong together, such as a font's width and weight. It fills its column and stays square.
