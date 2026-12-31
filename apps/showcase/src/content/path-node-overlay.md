---
title: PathNodeOverlay
description: The points and handles of a path, laid over the canvas to edit it in place.
related: [Bezier]
source: packages/component/src/organisms/PathNodeOverlay.jsx
parts:
  - PathNodeOverlay
examples:
  - basic
  - many
tags:
  - domain/components
---

```jsx
import { PathNodeOverlay } from '@kolkrabbi/kol-component'

<PathNodeOverlay layer={path} viewW={1080} viewH={608} toVirtual={toCanvas}
  updateLayer={update} beginTransaction={begin} commitTransaction={commit} onExit={leave} />
```

Drag a point or a handle, and hold Alt as you drag a point to pull handles out of it. Drag a box over points to pick them, or Shift and click one to add it or take it out; a frame stands round them and one drag moves them all. Double click the line to add a point, double click a point to make it a corner or smooth, Delete to take the picked points away, and Escape to leave. Each drag is one step to undo, between `beginTransaction` and `commitTransaction`.

It draws only the points and handles; the path is yours to draw under it. Give it your app's vector engine as `engine` for the full tools: Move, Lasso, Bend, Cut, Erase, Paint and Width. `layers` takes many paths in place of one, and points are picked across them. `onPicked` hands you the picked points for the fields beside the canvas: `x`, `y` and `mode`, each null where the points differ, with `onX`, `onY` and `onMode` to set them all. `pointMark` and `handleMark` set the shapes: round, square or diamond, and `auto` draws a corner square and a smooth point round. `drawing` shows the line of a path that is still being drawn, and `dashed` with it dashes the line out to the cursor.

`drawing` draws a path that is being made: its points, the first one filled, and its line out to the cursor. With `dashed` that last line is dashed and the placed segments stay solid.

For a curve in a field rather than on the canvas, use Bezier.
