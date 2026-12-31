---
aka: [Slider]
title: ControlSlider
kind: control
description: A track to pick a number, or a range, between two ends.
was: [Slider]
related: [ControlSliderGroup, ControlGroup, ControlKnob, LabeledControl]
source: packages/component/src/molecules/ControlSlider.jsx
parts:
  - ControlSlider
examples:
  - basic
  - range
  - size
  - fader
  - stops
  - fill-from
  - track
  - vertical
  - disabled
tags:
  - domain/components
---

```jsx
import { ControlSlider } from '@kolkrabbi/kol-component'

<ControlSlider aria-label="Opacity" value={opacity} onChange={setOpacity} />
```

It is only the track. Put it in a ControlGroup to show the value beside it, and in a LabeledControl for a label. `variant` is `simple`, `fader`, `scrub` or `panel`. `onChange` gets a plain number, or `[low, high]` with `knobs={2}`. Arrow keys move it one step, and Alt-click the track to put it back to `defaultValue`. `fillFrom` sets where the fill starts, 0 on a track that crosses 0. `track` is a CSS background for the whole track, such as a gradient, and takes the place of the fill. Its marks are a ControlSliderGroup.
