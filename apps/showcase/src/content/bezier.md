---
title: Bezier
description: Shape a curve by dragging its points and handles, with a reset and the three mirroring choices, or a spring by its bounce.
was: [BezierPathEditor, CurveOverlay]
related: [PathNodeOverlay, ControlsCard]
source: packages/component/src/organisms/Bezier.jsx
parts:
  - Bezier
examples:
  - basic
  - easing
  - easing-frame
  - closed
tags:
  - domain/components
---

```jsx
import { Bezier } from '@kolkrabbi/kol-component'

<Bezier value={points} onChange={setPoints} />
```

It fills the box it is given; set `aspect` to give it a shape of its own. Points run from 0 to 1 across and down, and each handle is measured from its point, so a point carries its handles when it moves.

Press a point to pick it, then choose how its two handles follow each other: no mirroring, the angle, or the angle and the length. Hold Alt as you drag a handle to break the mirroring for that drag. Reset puts back the points it was first given. `controls={false}` leaves the box alone, for points without handles or a frame with its own controls. `variant="spring"` draws a spring instead: `value` is its bounce, a number from 0 to 1, and one handle changes it. `springAt(t, bounce)` gives the same curve as a number, to draw or to move with. To edit a path on the canvas itself, use PathNodeOverlay.
