---
title: OriginPicker
description: Pick one of nine points on a box.
related: [AlignmentGrid, TransformationsPanel]
source: packages/component/src/atoms/OriginPicker.jsx
parts:
  - OriginPicker
examples:
  - basic
  - size
  - flow
tags:
  - domain/components
---

```jsx
import { OriginPicker } from '@kolkrabbi/kol-component'

<OriginPicker value={point} onChange={setPoint} ariaLabel="Transform origin" />
```

The point is where a shape turns and scales from, or where it is pinned. Each value is 0, 0.5 or 1 from the top left. Tab reaches the picked point and the arrow keys move it. With `wide` the box fills its cell.
