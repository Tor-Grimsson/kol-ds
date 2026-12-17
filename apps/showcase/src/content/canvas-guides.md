---
title: CanvasGuides
description: Guide lines across a canvas, dragged off its rulers.
related: [Canvas, CanvasRuler]
source: packages/component/src/organisms/Canvas.jsx
parts:
  - CanvasGuides
examples:
  - basic
  - locked
tags:
  - domain/components
---

```jsx
import { CanvasGuides, CanvasRuler } from '@kolkrabbi/kol-component'

const [guides, setGuides] = useState({ h: [], v: [] })

<div ref={box} className="relative p-[18px]">
  <CanvasRuler containerRef={box} />
  <CanvasGuides containerRef={box} guides={guides} setGuides={setGuides} interactive />
  <div data-canvas-frame>…</div>
</div>
```

Drag off a ruler to add a guide, grab a line to move it, and drop it back on its ruler to take it away. You keep the positions, in the frame's own units.
