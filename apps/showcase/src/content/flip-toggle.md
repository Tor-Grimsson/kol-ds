---
title: FlipToggle
description: A panel switch with two or three positions, and the lit rocker that powers a rack.
related: [LED, JackSocket, Switch]
source: packages/hardware/src/switches/FlipToggle.jsx
parts:
  - FlipToggle
  - RockerSwitch
examples:
  - basic
  - rocker
tags:
  - domain/components
---

```jsx
import { FlipToggle } from '@kolkrabbi/kol-hardware'

<FlipToggle value={on} onChange={setOn} labelA="On" labelB="Off" />
```

A press moves it to the next position. With two positions `value` is true or false; with three it is 0, 1 or 2. For a switch in an app's settings, use Switch.
