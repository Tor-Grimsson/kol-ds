---
title: ControlsCard
description: A preview with the controls that change it beside it, a menu and then fields or sliders.
was: [CurveEditor]
related: [TypeTester, Dropdown, Slider, LabeledControl]
source: packages/component/src/molecules/ControlsCard.jsx
parts:
  - ControlsCard
examples:
  - curve
  - sliders
  - stacked
tags:
  - domain/components
---

```jsx
import { ControlsCard, Slider } from '@kolkrabbi/kol-component'

<ControlsCard label="Shape" options={shapes} value={shape} onChange={setShape} preview={<Shape />}>
  <Slider label="Size" value={size} onChange={setSize} />
</ControlsCard>
```

The menu picks what the preview shows, and the fields or sliders under it tune it. The controls stand in a column beside the preview, and go over it on a phone. Set `stacked` to put them in a row over the preview, for a wide preview such as a line of type.
