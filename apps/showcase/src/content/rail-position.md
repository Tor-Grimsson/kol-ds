---
title: RailPosition
description: The Position section of an editor's right rail: alignment, X and Y, rotation and the flips.
related: [RailLayout, RailAppearance, AlignmentGrid]
source: packages/component/src/organisms/RailSections.jsx
parts:
  - RailPosition
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { RailPosition } from '@kolkrabbi/kol-component'

<RailPosition x={x} y={y} rotation={rotation} onX={setX} onY={setY} onRotation={setRotation} onAlign={align} onRotate={turn} onFlip={flip} />
```

A field takes a sum, such as `440+20`. A `null` in `x`, `y` or `rotation` reads Mixed, for several layers whose values differ. With `rotatable={false}` the row has the flips alone, and with `flippable={false}` too the row is gone. `alignable={false}` leaves out the aligns. What you put in it stands under the fields. `ends={{ x, y, rotation }}` puts a node of yours at a field's end, such as a keyframe diamond.
