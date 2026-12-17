---
title: TimeStrip
description: The clock as a line to scrub, with the loop marked under it.
related: [Timecode, TimelineDock]
source: packages/hardware/src/panel/TimeStrip.jsx
parts:
  - TimeStrip
examples:
  - basic
  - lanes
tags:
  - domain/components
---

```jsx
import { TimeStrip } from '@kolkrabbi/kol-hardware'
import { createTransport } from '@kolkrabbi/kol-hardware/signal'

const clock = createTransport({ loopIn: 1, loopOut: 5, looping: true })

<TimeStrip transport={clock} />
```

Grab it to move the playhead; it never starts or stops the clock. The clock comes from `createTransport()`, and everything reading it moves together. On its own it pins to the bottom of its box; set `framed={false}` to place it yourself.
