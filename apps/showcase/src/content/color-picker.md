---
title: ColorPicker
description: Picks a colour, a gradient, a pattern, an image or a video.
was: [ColorPickerPopover, PopoverPaint, PopoverSolid, SliderStops]
related: [Swatch, Eyedropper, SwatchStack, PaletteGenerator, Stroke]
source: packages/component/src/organisms/ColorPicker.jsx
parts:
  - ColorPicker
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
tags:
  - domain/components
---

```jsx
import { ColorPicker } from '@kolkrabbi/kol-component'

<ColorPicker color={hex} onChange={({ value, opacity }) => setColor(value)} />
```

Alone it is a swatch that opens the picker. Give it `anchor` and `open` to open it beside your own button, or `inline` to put it in the page. Every change comes back as `{ value, opacity }`.
