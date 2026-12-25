---
title: JackSocket
description: A patch jack, an input or an output, and the cables that hang between them.
was: [SliderCv]
related: [ControlKnob, LED, FlipToggle]
source: packages/hardware/src/indicators/JackSocket.jsx
parts:
  - JackSocket
  - LabeledJack
  - PatchCableOverlay
  - KnobCv
examples:
  - basic
  - labeled
  - knob-cv
tags:
  - domain/components
---

```jsx
import { JackSocket, PatchCableOverlay } from '@kolkrabbi/kol-hardware'

<JackSocket type="out" active onPointerDown={startCable} />
<PatchCableOverlay cables={[{ from: { x: 64, y: 72 }, to: { x: 260, y: 40 } }]} />
```

The jack only draws. Where a cable starts and ends is yours: start one in `onPointerDown` and hand its ends to PatchCableOverlay, which hangs it between them. Drag from the output to an input above to patch it, and again to take it out.
