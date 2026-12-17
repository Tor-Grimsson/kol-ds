---
title: Slider
kind: control
description: A track to pick a number between two ends.
source: packages/component/src/molecules/Slider.jsx
parts:
  - Slider
examples:
  - basic
  - dual
  - stops
  - vertical
  - disabled
tags:
  - domain/components
---

```jsx
import { Slider } from '@kolkrabbi/kol-component'

<Slider label="Opacity" value={opacity} onChange={setOpacity} />
```

`onChange` always gets a plain number. Alt-click the track to put it back to `defaultValue`.
