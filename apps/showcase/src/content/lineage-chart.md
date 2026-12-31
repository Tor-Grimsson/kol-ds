---
title: LineageChart
description: Things on a time axis and the lines between them.
related: [Chart, RadialBars]
source: packages/dashboards/src/charts/LineageChart.jsx
parts:
  - LineageChart
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { LineageChart } from '@kolkrabbi/kol-dashboards'

<LineageChart chains={[{ chain: [{ id: 'kol-ui', date: '2025-03-01' }, { id: 'kol-shell', date: '2025-09-12' }] }]} />
```

A dot stands where a thing first appears, with its name at the right and a link to each thing that grew out of it. One that ended is in `ends`: it runs out to its end date, to a bar or into the row of what took it. A name is cut where it would reach the next dot on its row.
