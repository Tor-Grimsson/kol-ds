---
title: PathNodeOverlay
description: The points and handles of a path, laid over the canvas to edit it in place.
related: [Bezier]
source: packages/component/src/organisms/PathNodeOverlay.jsx
parts:
  - PathNodeOverlay
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { PathNodeOverlay } from '@kolkrabbi/kol-component'

<PathNodeOverlay layer={path} viewW={1080} viewH={608} toVirtual={toCanvas}
  updateLayer={update} beginTransaction={begin} commitTransaction={commit} onExit={leave} />
```

Drag a point or a handle, and hold Alt as you drag a point to pull handles out of it. Double click the line to add a point, double click a point to make it a corner or smooth, Delete to take the picked point away, and Escape to leave. Each drag is one step to undo, between `beginTransaction` and `commitTransaction`.

It draws only the points and handles; the path is yours to draw under it. Give it your app's vector engine as `engine` for the full tools: Move, Lasso, Bend, Cut, Erase, Paint and Width. For a curve in a field rather than on the canvas, use Bezier.
