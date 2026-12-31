---
title: PickerFill
description: Picks a colour, a gradient, a pattern, an image, a video or a shader.
was: [ColorPicker, ColorPickerPopover, PopoverPaint, PopoverSolid, SliderStops]
related: [RailTweaks, Swatch, Eyedropper, SwatchStack, PaletteGenerator, Stroke]
source: packages/component/src/organisms/PickerFill.jsx
parts:
  - PickerFill
  - ObjectControlGradient
  - SliderStops
examples:
  - basic
  - swatch
  - paints
  - shader
  - kinds
  - library
  - trigger
  - footer
  - modes
  - gradient-stops
  - control-gradient
  - control-ring
  - control-point
  - mesh-freeform
  - object-points
tags:
  - domain/components
---

```jsx
import { PickerFill } from '@kolkrabbi/kol-component'

<PickerFill color={hex} onChange={({ value, opacity }) => setColor(value)} />
```

Alone it is a swatch that opens the picker. Give it `anchor` and `open` to open it beside your own button, or `inline` to put it in the page. Every change of a colour comes back as `{ value, opacity }`. A `shader` is a name and a list of settings, and its rows are drawn by RailTweaks. Shader is among the paints only when you hand one in.
