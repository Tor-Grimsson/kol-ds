---
title: ConstructionFrameLine
description: A line of a construction drawing, or its dashed guide.
related: [SelectionOverlay, CanvasGuides, GlyphMetrics]
source: packages/component/src/atoms/ConstructionForm.jsx
parts:
  - ConstructionFrameLine
examples:
  - basic
  - label
tags:
  - domain/components
---

```jsx
import { ConstructionFrameLine } from '@kolkrabbi/kol-component'

<svg viewBox="0 0 240 120">
  <ConstructionFrameLine x1={20} y1={100} x2={220} y2={100} />
  <ConstructionFrameLine guide x1={20} y1={30} x2={220} y2={30} />
</svg>
```

Draw it in an SVG, from point to point or along a path `d`. The line stays 1 pixel wide at any zoom. `guide` draws the dashed line in the guide colour. `label` names the line: words at its end, over it, in the line's colour, 11 high at any zoom. `anchor="start"` sets the words past the line's end instead, 8 on and level with it. For a line given as `d`, `at` is where the words end.
