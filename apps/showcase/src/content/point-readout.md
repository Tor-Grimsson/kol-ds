---
aka: [Point Readout, Touch values]
title: PointReadout
description: The values under a finger or a pointer, on a small card over it.
related: [SelectionOverlay, Canvas, XYPad]
source: packages/component/src/utilities/PointReadout.jsx
parts:
  - PointReadout
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { PointReadout } from '@kolkrabbi/kol-component'

<PointReadout at={at} rows={[['Width', 62], ['Weight', 480]]} />
```

`at` is the point on the screen, `{ x, y }` in pixels, and `rows` the names and their values. Set `at` as the drag moves and clear it when the drag ends: with no point, nothing is drawn. The card stays whole inside the screen and never answers the pointer.
