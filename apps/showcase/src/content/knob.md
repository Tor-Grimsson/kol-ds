---
title: Knob
description: A dial you drag up and down to set a number.
related: [XYPad, Slider]
source: packages/component/src/molecules/Knob.jsx
parts:
  - Knob
examples:
  - basic
  - step
  - disabled
  - knob-panel
  - param-bind-dot
tags:
  - domain/components
---

```jsx
import { Knob } from '@kolkrabbi/kol-component'

<Knob label="Drive" value={drive} onChange={setDrive} />
```

Drag up to turn it up. Alt and a click put it back to `defaultValue`. Where there is room for a line, use a Slider.
