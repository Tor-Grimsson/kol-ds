---
title: CanvasRuler
description: Rulers along the top and left of a canvas.
related: [Canvas, CanvasGuides]
source: packages/component/src/organisms/Canvas.jsx
parts:
  - CanvasRuler
examples:
  - basic
  - top
  - plain
tags:
  - domain/components
---

```jsx
import { CanvasRuler } from '@kolkrabbi/kol-component'

<div ref={box} className="relative p-[18px]">
  <CanvasRuler containerRef={box} />
  <div data-canvas-frame>…</div>
</div>
```

The rulers count in the frame's own units, so they stay right at any zoom. Leave an 18 gutter in the box for them, and mark the frame with `data-canvas-frame`. Drag off a ruler to add a guide when CanvasGuides is in the same box.
