---
title: SwatchStack
description: The fill and stroke chips, one over the other.
related: [Swatch, Eyedropper, ColorPicker, Stroke]
source: packages/component/src/molecules/SwatchControls.jsx
parts:
  - SwatchStack
examples:
  - basic
  - variant
  - on-pick
tags:
  - domain/components
---

```jsx
import { SwatchStack } from '@kolkrabbi/kol-component'

<SwatchStack fillColor={fill} strokeColor={stroke} activePaint="fill" onSwap={swap} onClear={clear} />
```

The chip on top is the one being edited. The arrow swaps the two, the small dot clears the one on top.
