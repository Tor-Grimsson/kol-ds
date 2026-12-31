---
title: Transport
description: Play, the time and its settings, in one bar.
related: [ToolRail, Timecode, TimelineDock]
source: packages/shell/src/Transport.jsx
parts:
  - Transport
examples:
  - basic
  - moves
  - length
tags:
  - domain/components
---

```jsx
import { Transport } from '@kolkrabbi/kol-shell'

<Transport playing={playing} onPlay={setPlaying} time={time} onTime={setTime} length={length} onLength={setLength} />
```

The time is a field: press it, type, and press Enter. Playing stops while you type, and 0 goes to the start. The sliders button opens the unit, the length and the loop.
