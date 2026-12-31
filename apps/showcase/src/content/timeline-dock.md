---
title: TimelineDock
description: The keyframe timeline under a canvas.
related: [Timecode, TimeStrip]
source: packages/component/src/organisms/TimelineDock.jsx
parts:
  - TimelineDock
examples:
  - basic
  - lanes
tags:
  - domain/components
---

```jsx
import { TimelineDock } from '@kolkrabbi/kol-component'

<TimelineDock layers tracks={rows} time={time} duration={12} playing={playing}
  onSeek={seek} onPlay={setPlaying} onKeyMove={moveKey} />
```

It docks along the bottom of an editor. Scrub the ruler to move the playhead, drag a key to move it, and Alt and click a key to take it away. Zoom the lanes from the bar, or expand the whole timeline.

The clock is yours: pass the time in, and move it in `onSeek` and `onPlay`. `transport={false}` leaves out Play and Loop, for a rail that has them in its head.
