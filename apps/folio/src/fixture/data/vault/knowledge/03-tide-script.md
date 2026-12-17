---
title: Tide script
updated: 2026-03
---

# Tide script

The small script that prints the week's tides on the timetable backs.

```js
export const tide = (hour) => Math.sin((hour / 12.4) * Math.PI * 2)
export const week = () => Array.from({ length: 7 * 24 }, (_, h) => tide(h).toFixed(2))
```

The source lives in the [writer's new folder](/library/documents/new/untitled.js).
