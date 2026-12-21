---
title: LED
aka: [LedKey, LedKeyGrid, LedToggle, IconButton, Icon Button, IconButtonSelect, Icon Button Select]
description: A small lamp that lights to show a state, in one of five colors or your own.
related: [JackSocket, FlipToggle, ControlKnob]
source: packages/hardware/src/indicators/LED.jsx
parts:
  - LED
  - LedKey
  - LedKeyGrid
  - LedToggle
examples:
  - basic
  - keys
tags:
  - domain/components
---

```jsx
import { LED } from '@kolkrabbi/kol-hardware'

<LED color="green" active={running} />
```

Give it `onClick` and the lamp takes a press over a slightly larger area than it draws. Press the lamps above to light them.
