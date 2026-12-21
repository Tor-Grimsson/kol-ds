---
aka: [Knob]
title: ControlKnob
was: [Knob]
description: A knob you drag up and down to set a number, or sideways on the wheel.
related: [ControlKnobGroup, ControlGroup, ControlSlider, XYPad]
source: packages/hardware/src/value/ControlKnob.jsx
parts:
  - ControlKnob
examples:
  - basic
  - finish
  - color
  - step
  - disabled
  - knob-panel
  - param-bind-dot
tags:
  - domain/components
---

```jsx
import { ControlKnob } from '@kolkrabbi/kol-hardware'

<ControlKnob variant="flat" size="md" aria-label="Drive" value={drive} onChange={setDrive} />
```

Drag up to turn it up, or sideways on the wheel. Arrow keys move it one step, and Alt and a press put it back to `defaultValue`. It is only the knob: a ControlKnobGroup puts marks or a ring around it, a ControlGroup a label and fields. Where there is room for a line, use a ControlSlider. `variant="dial"` is gone and draws `flat`.
