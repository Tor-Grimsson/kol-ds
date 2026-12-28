---
title: OutputFrame
description: The output's picture, small in the stage's corner.
related: [Canvas, ToolRail]
source: packages/shell/src/OutputFrame.jsx
parts:
  - OutputFrame
  - FloatingEdges
  - FloatingGrip
  - FpsChip
examples:
  - basic
  - corner
  - resize
  - aspect
  - grip
tags:
  - domain/components
---

```jsx
import { OutputFrame } from '@kolkrabbi/kol-shell'

<OutputFrame label="Output" canvasRef={canvas} onGo={goToOutput} />
```

Put it in the stage, which needs a position of its own. You draw the canvas: set its `width` and `height`, and its `aspectRatio` to the picture's. A press calls `onGo`, for you to bring the source into view.

Drag it to move it, or drag any edge or corner to resize it; neither calls `onGo`. Nothing is drawn for the resize, the pointer changes. `resize="grip"` draws the grip instead, `"both"` has the two, `false` neither, and `handles` picks the sides, `['n', 'w', 'nw']`.

It keeps its shape. `aspect="free"` lets it take any, and a number is a width over height. Hold Shift to turn one into the other. In another shape than the picture's, the whole picture shows on black.

`corner` is where it starts, and `storageKey` remembers its place and size in the browser. `FpsChip` moves the same way and takes the same two.

A part of your own floats with `useFloating`: `resize: 'edges'` returns `edges` for `<FloatingEdges {...edges} />`, and `'grip'`, what it does when unset, returns `grip` for `<FloatingGrip {...grip} />`. `FloatingGrip` takes `variant`: `boxed`, `bare` or `corner`. Size the part with `box.width` and `box.height`, which are there from the first resize.
