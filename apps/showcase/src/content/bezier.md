---
title: Bezier
description: Shape a curve by dragging its points and handles, with a reset and the three mirroring choices.
was: [BezierPathEditor, CurveOverlay]
related: [PathNodeOverlay, ControlsCard]
source: packages/component/src/organisms/Bezier.jsx
parts:
  - Bezier
examples:
  - basic
  - easing
  - closed
tags:
  - domain/components
---

```jsx
import { Bezier } from '@kolkrabbi/kol-component'

<Bezier value={points} onChange={setPoints} />
```

It fills the box it is given; set `aspect` to give it a shape of its own. Points run from 0 to 1 across and down, and each handle is measured from its point, so a point carries its handles when it moves.

Press a point to pick it, then choose how its two handles follow each other: no mirroring, the angle, or the angle and the length. Hold Alt as you drag a handle to break the mirroring for that drag. Reset puts back the points it was first given. To edit a path on the canvas itself, use PathNodeOverlay.
