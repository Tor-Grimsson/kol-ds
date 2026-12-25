---
title: ZoomBar
description: The canvas zoom, with steps and a field.
related: [Canvas, ToolRail]
source: packages/component/src/molecules/ZoomBar.jsx
parts:
  - ZoomBar
examples:
  - basic
  - actions
tags:
  - domain/components
---

```jsx
import { ZoomBar } from '@kolkrabbi/kol-component'

<ZoomBar value={zoom} onChange={setZoom} />
```

You keep the zoom, where 1 is 100%. A step adds or takes 10%, and the field takes a typed percent on Enter or when you leave it. The zoom stays between `min` and `max`.
