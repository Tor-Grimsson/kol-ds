---
title: Output
description: A box with a picture in it, with a head, a caption and its size.
was: [OutputFrame]
related: [WindowFrame, Media, Canvas, ToolRail]
source: packages/component/src/molecules/Output.jsx
parts:
  - Output
  - FloatingEdges
  - FloatingGrip
  - FpsChip
examples:
  - basic
  - checker
  - screen
  - press
  - cover
  - floating
  - own-shape
  - corner
  - resize
  - aspect
  - grip
  - points
  - page
tags:
  - domain/components
---

```jsx
import { Output } from '@kolkrabbi/kol-component'

<Output title="Preview" live src={picture} caption="1 file" size="1080 × 1080 px" />
```

Use it for any box something is drawn into. The picture is an image (`src`), your canvas (`canvasRef`), a canvas it calls you to draw (`draw`), or any part (`children`). `aspect` is the box's shape, null fills the parent, and `auto` takes the picture's own shape.

`canvasAttrs` puts attributes on your canvas itself, such as a `data-*` mark to find it by. Any other prop lands on the outer box.

A `WindowFrame` draws one in its column: hand it the same props as `output`.

## Floating

Put it in the stage, which needs a position of its own. Name it with `label`, such as "Go to Output", and bring the source into view in `onClick`. With `aspect="auto"` the box follows your canvas: set its `width` and `height`, and its `style.aspectRatio` to the picture's.

`floating` takes `true`, or `{ corner, storageKey, resize, aspect, handles }`. Drag it to move it, or drag any edge or corner to resize it; neither calls `onClick`. Nothing is drawn for the resize, the pointer changes. `resize: 'grip'` draws the grip instead, `'both'` has the two, `false` neither, and `handles` picks the sides, `['n', 'w', 'nw']`.

It keeps its shape. `aspect: 'free'` in `floating` lets it take any, and a number is a width over height. Hold Shift to turn one into the other. In another shape than the picture's, the whole picture shows on the ground; `ground="black"` is the usual one.

`corner` is where it starts, and `storageKey` remembers its place and size in the browser. `FpsChip` moves the same way and takes the same two.

A picture under a head with buttons is a window: put an `Output` in a [ModalDialog](/components/modal-shell#a-preview-over-a-canvas) with `movable` and `blocking={false}`.

A part of your own floats with `useFloating`: `resize: 'edges'` returns `edges` for `<FloatingEdges {...edges} />`, and `'grip'`, what it does when unset, returns `grip` for `<FloatingGrip {...grip} />`. `FloatingGrip` takes `variant`: `boxed`, `bare` or `corner`. Size the part with `box.width` and `box.height`, which are there from the first resize.
