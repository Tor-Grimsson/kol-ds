---
title: Swatch
description: A square of one colour.
was: [ColorSwatch]
related: [ColorPicker, Eyedropper, SwatchStack]
source: packages/component/src/molecules/Swatch.jsx
parts:
  - Swatch
examples:
  - basic
  - size
  - radius
  - variant
  - show-transparent
  - color-input-row
  - color-ramp
  - swatch-grid
  - swatch-tile
  - swatch-caption
  - swatch-controls
tags:
  - domain/components
---

```jsx
import { Swatch } from '@kolkrabbi/kol-component'

<Swatch hex="#49A0A2" selected={on} onClick={pick} />
```

With `onClick` it is a button; without, a picture of the colour.
