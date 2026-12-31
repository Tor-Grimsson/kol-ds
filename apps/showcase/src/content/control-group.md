---
aka: [Control Group]
title: ControlGroup
kind: control
description: Puts a label and fields for its values on any control.
related: [ControlSlider, ControlSliderGroup, ControlKnob, ControlKnobGroup, LabeledControl, InputGroup, ColorInputRow]
source: packages/component/src/molecules/ControlGroup.jsx
parts:
  - ControlGroup
examples:
  - basic
  - text
  - range
  - knob
  - joined
  - stacked
  - no-field
  - label
tags:
  - domain/components
---

```jsx
import { ControlGroup, ControlSlider } from '@kolkrabbi/kol-component'

<ControlGroup label="Opacity" value={opacity} onChange={setOpacity}>
  <ControlSlider />
</ControlGroup>
```

The value, its ends and its step are set on the group, which hands them to the control. `label` names it, `direction` is `row` or `stacked`, and `input` is `filled`, `ghost`, `cap` (the value on a fader's cap) or `none`, with `labelSide` for the label. Two values give a field at each end. In a field, Enter keeps what you typed, Escape puts the old value back, and the arrow keys step it, ten at a time with Shift.

`variant="joined"` puts a ControlSlider and its number in one field with a line between them, the track filled in the accent. It is a row with one number. `suffix` is small text after the number, such as %.
