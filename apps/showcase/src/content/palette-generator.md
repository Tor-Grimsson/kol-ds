---
title: PaletteGenerator
description: Roll, tune, lock and save a palette of colours.
was: [PaletteBody]
related: [ColorPicker, Swatch]
source: packages/component/src/organisms/PaletteGenerator.jsx
parts:
  - PaletteGenerator
examples:
  - basic
  - palette-harmony-wheel
tags:
  - domain/components
---

```jsx
import { PaletteGenerator } from '@kolkrabbi/kol-component'

<PaletteGenerator engine={engine} controlSize="sm" />
```

The palette maths and the open file come from your app as `engine`. Each colour is a flag on the spectrum: drag it across for its hue, up or down for its lightness. Roll makes a new palette and keeps the locked colours; its arrow picks the relationship.
