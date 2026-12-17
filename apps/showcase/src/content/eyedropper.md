---
title: Eyedropper
description: An eyedropper and the colour it last picked.
was: [EyedropPick]
related: [ColorPicker, Swatch, SwatchStack]
source: packages/component/src/molecules/Eyedropper.jsx
parts:
  - Eyedropper
examples:
  - basic
  - disabled
tags:
  - domain/components
---

```jsx
import { Eyedropper } from '@kolkrabbi/kol-component'

<Eyedropper sampleColor={sample} onPick={pick} />
```

The button shows only in a browser that can pick a colour from the screen. Your `onPick` opens the browser's eyedropper.
