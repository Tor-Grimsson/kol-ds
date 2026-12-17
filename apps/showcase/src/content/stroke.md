---
title: Stroke
description: An outline's colour, weight, position and settings, as a section of a rail.
was: [PopoverStroke, StrokePanel]
related: [ColorPicker, Swatch]
source: packages/component/src/organisms/Stroke.jsx
parts:
  - Stroke
examples:
  - basic
  - settings
  - fewer-rows
  - nib
  - mixed
tags:
  - domain/components
---

```jsx
import { Stroke } from '@kolkrabbi/kol-component'

<Stroke value={stroke} onChange={(part) => setStroke({ ...stroke, ...part })} />
```

It sits in an editor's rail under the layer it changes. The button at the end of the weight opens the settings: style, width profile, end points, join and miter angle. Every change comes back as one small part, such as `{ join: 'round' }`.
