---
title: Modular
description: A rack, its rows, the module faces that sit in them, their jacks and the cables between them.
related: [JackSocket, ControlKnob, LED, FlipToggle]
source: packages/hardware/src/frames/Rack.jsx
parts:
  - RackCase
  - RackRow
  - RackSlot
  - ModuleFrame
examples:
  - rack
  - face-1u
  - face-knobs
  - face-screen
  - jacks
  - cable
tags:
  - domain/components
---

```jsx
import { RackCase, RackRow, RackSlot, ModuleFrame, ModuleLFO } from '@kolkrabbi/kol-hardware'

<RackCase hp={36}>
  <RackRow>
    <RackSlot hp={6}>
      <ModuleFrame label="LFO" enabled={on} onToggle={toggle}>
        <ModuleLFO id="lfo" shape={shape} rate={rate} depth={depth} offset={offset} />
      </ModuleFrame>
    </RackSlot>
  </RackRow>
  <RackRow height="1u" />
</RackCase>
```

RackCase is the case and RackRow a 3U or a 1U row in it. A module is three parts: RackSlot is its place and width in HP, ModuleFrame its plate and header, and a `Module` part its body. The rack only draws. What each module does, its signals and where a cable ends are yours.
