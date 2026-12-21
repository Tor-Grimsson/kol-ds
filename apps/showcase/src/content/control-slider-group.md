---
title: ControlSliderGroup
kind: control
description: A ControlSlider with marks beside its track.
related: [ControlSlider, ControlGroup, ControlKnobGroup]
source: packages/component/src/molecules/ControlSliderGroup.jsx
parts:
  - ControlSliderGroup
examples:
  - basic
  - stops
  - group
tags:
  - domain/components
---

```jsx
import { ControlSliderGroup } from '@kolkrabbi/kol-component'

<ControlSliderGroup scale="lines" numbers aria-label="Level" value={level} onChange={setLevel} />
```

`scale` is `lines`, every 5 with `numbers` every 20, or `stops`, one every 10, as dots or lights (`type`) on one side, both or in the track (`side`). Arrow keys move it one step, and Alt and a press put it back.
