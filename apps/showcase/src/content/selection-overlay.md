---
title: SelectionOverlay
description: The outline, the handles and the size of a selected box on a canvas.
related: [SelectionMeasure, Canvas, PathNodeOverlay, ConstructionFrameLine, PointReadout]
source: packages/component/src/utilities/SelectionOverlay.jsx
parts:
  - SelectionOverlay
  - OverlayName
  - OverlayMark
  - OverlayTag
  - OverlayRegions
  - OverlayCaret
examples:
  - basic
  - zoom
  - radius
  - marks
  - dashed
  - name
  - mark-label
  - regions
  - caret
tags:
  - domain/components
---

```jsx
import { SelectionOverlay } from '@kolkrabbi/kol-component'

<SelectionOverlay box={{ x: 80, y: 60, w: 200, h: 120 }} />
```

Put it beside the box, in the same layer. It draws only: each handle has a `data-handle` with its name, and your own pointer code starts the drag. In a zoomed canvas the handles and the label keep their size on screen. `variant="corners"` is one line with four corner squares. With no rotation it lands on whole pixels at any zoom and pan. In that build, `radius` (one number, or four for NW, NE, SE, SW) adds a round handle inside each corner, named `RAD-NW`, `RAD-NE`, `RAD-SE` and `RAD-SW`; `radiusActive` (a corner, or `all`) shows the radius on a chip and draws the rounded outline while you drag.

Three more variants draw what a drag needs. `snap` is a line across the layer at `box.x` and at `box.y`, `distance` is the space between `box` and `to`, and `area` is the box of a drag to select. With `dashed` that box is one that will be made: a dashed edge and a stronger tint.

OverlayTag is the accent chip beside a point, upright and one size whatever turns or scales its layer; `OverlayMark label` is a plain name beside an SVG handle. PointReadout is the card of values over a finger or a pointer: `at` is the point on the screen and `rows` its names and values, and it stays whole inside the screen.

OverlayRegions draws areas that answer a press, each an SVG path in `regions`. You hold `over` and `picked`, and `onPress`, `onEnter` and `onLeave` give the area's index and the event. It covers its layer, so a press between the areas does nothing. OverlayCaret is the caret of text you draw yourself: `x`, `y` and `height`, one screen pixel wide at any zoom. With `variant="type"` it is a type editor's caret: the line in the guide colour with a triangle at each end. The corner build takes `diagonal`, `down` or `up`: a dashed accent line across the box, for a shape kept square while it is drawn. `OverlayMark labelSide="left"` puts a handle's name on its left.
