---
title: SelectionOverlay
description: The outline, the handles and the size of a selected box on a canvas.
related: [SelectionMeasure, Canvas, PathNodeOverlay, ConstructionFrameLine]
source: packages/component/src/utilities/SelectionOverlay.jsx
parts:
  - SelectionOverlay
examples:
  - basic
  - zoom
  - radius
  - marks
tags:
  - domain/components
---

```jsx
import { SelectionOverlay } from '@kolkrabbi/kol-component'

<SelectionOverlay box={{ x: 80, y: 60, w: 200, h: 120 }} />
```

Put it beside the box, in the same layer. It draws only: each handle has a `data-handle` with its name, and your own pointer code starts the drag. In a zoomed canvas the handles and the label keep their size on screen. `variant="corners"` is one line with four corner squares. With no rotation it lands on whole pixels at any zoom and pan. In that build, `radius` (one number, or four for NW, NE, SE, SW) adds a round handle inside each corner, named `RAD-NW`, `RAD-NE`, `RAD-SE` and `RAD-SW`; `radiusActive` (a corner, or `all`) shows the radius on a chip and draws the rounded outline while you drag.

Three more variants draw what a drag needs. `snap` is a line across the layer at `box.x` and at `box.y`, `distance` is the space between `box` and `to`, and `area` is the box of a drag to select.
