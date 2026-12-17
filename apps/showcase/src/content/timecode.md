---
title: Timecode
description: Where the playhead is, and how long the whole thing runs.
related: [TimelineDock, TimeStrip]
source: packages/shell/src/Timecode.jsx
parts:
  - Timecode
examples:
  - basic
  - position
tags:
  - domain/components
---

```jsx
import { Timecode } from '@kolkrabbi/kol-shell'

<Timecode current="00:04:12" total="00:12:00" />
```

Its numbers keep their width as they change, so the line does not jump while it plays. Format the time as you like; it shows what it is given.
