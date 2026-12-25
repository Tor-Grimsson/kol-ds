---
title: SwatchStack
description: The fill and stroke chips, one over the other.
was: [SwatchControls]
related: [Swatch, Eyedropper, PickerFill, Stroke]
source: packages/component/src/molecules/SwatchStack.jsx
parts:
  - SwatchStack
examples:
  - basic
  - variant
  - on-pick
  - eyedropper
tags:
  - domain/components
---

```jsx
import { SwatchStack } from '@kolkrabbi/kol-component'

<SwatchStack fillColor={fill} strokeColor={stroke} activePaint="fill" onSwap={swap} onClear={clear} />
```

The chip on top is the one being edited. The arrow swaps the two, the small dot clears the one on top. What you put inside it, such as an Eyedropper, stands beside the chips.
