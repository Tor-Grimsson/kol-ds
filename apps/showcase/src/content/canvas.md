---
title: Canvas
description: A frame of a set shape on a stage you pan and zoom, with rulers, guides and the zoom it is at.
was: [CanvasEditor, ZoomReadout]
related: [CanvasGuides, CanvasRuler, SelectionMeasure, TabsDocument, ToolRail, ZoomBar]
source: packages/component/src/organisms/Canvas.jsx
parts:
  - CanvasEditor
examples:
  - basic
  - letterbox
  - preview
tags:
  - domain/components
---

```jsx
import { Canvas } from '@kolkrabbi/kol-component'

<Canvas aspect="16:9" panEnabled guides={guides} setGuides={setGuides}>
  <Artwork />
</Canvas>
```

The frame is 1080 wide in its own units at any size, so what you draw in it keeps its place. With `panEnabled` the stage pans with Space and a drag or two fingers, and zooms with a pinch or Command and the wheel; Command 0 puts it back. The zoom shows at the bottom right, and a press on it fits the frame again.

`frameGuides={false}` draws the frame without its edge and its ratio label. The rulers and guides are CanvasRuler and CanvasGuides. ZoomBar is a row with steps and a field for the zoom. To show the zoom in your own chrome, with a menu of steps, use a Menu and keep the view yourself with `view` and `onViewChange`; a `zoom` of 1 is the frame fitted.

A frame's fill ends one screen pixel inside the frame, so it never shows as a line past a picture that ends a part of a pixel short. A host that scales the frame itself sets `--kol-canvas-zoom` to its zoom.
