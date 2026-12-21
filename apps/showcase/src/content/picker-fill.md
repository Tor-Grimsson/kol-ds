---
title: PickerFill
description: Picks a colour, a gradient, a pattern, an image or a video.
was: [ColorPicker, ColorPickerPopover, PopoverPaint, PopoverSolid, SliderStops]
related: [Swatch, Eyedropper, SwatchStack, PaletteGenerator, Stroke]
source: packages/component/src/organisms/PickerFill.jsx
parts:
  - PickerFill
  - ObjectControlGradient
  - SliderStops
examples:
  - basic
  - swatch
  - paints
  - kinds
  - library
  - trigger
  - footer
  - modes
  - gradient-stops
  - control-gradient
  - mesh-freeform
  - object-points
tags:
  - domain/components
---

```jsx
import { PickerFill } from '@kolkrabbi/kol-component'

<PickerFill color={hex} onChange={({ value, opacity }) => setColor(value)} />
```

Alone it is a swatch that opens the picker. Give it `anchor` and `open` to open it beside your own button, or `inline` to put it in the page. Every change comes back as `{ value, opacity }`.
