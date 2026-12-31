---
aka: [Light, Angle]
title: LightPad
description: Drag a light round a shape to set its angle and its strength.
related: [XYPad, OriginPicker, ControlKnob, ControlGroup]
source: packages/component/src/molecules/LightPad.jsx
parts:
  - LightPad
examples:
  - basic
  - angle
  - size
  - disabled
tags:
  - domain/components
---

```jsx
import { LightPad } from '@kolkrabbi/kol-component'

<LightPad angle={light.angle} strength={light.strength} onChange={setLight} />
```

The angle is where the light stands, clockwise from above: 90 is at the right. The strength is how far it is from the centre, in percent. Drag the light, or type in the fields.

Leave `strength` out for a setting that is only an angle or a direction. The light then stays at one distance, there is one field, and `onChange` gets `{ angle }`.

Tab reaches the pad. The left and right arrow keys turn the light, up and down change the strength, and Shift makes a step ten. For the words, put it in a LabeledControl.
