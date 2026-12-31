---
title: RadialBars
description: Counts around a dial, a bar a row, clockwise from the top.
related: [Chart, LineageChart]
source: packages/dashboards/src/charts/RadialBars.jsx
parts:
  - RadialBars
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { RadialBars } from '@kolkrabbi/kol-dashboards'

<RadialBars data={[{ key: 0, label: '00', value: 3 }, { key: 1, label: '01', value: 1 }]} label="visits" />
```

A bar grows outward by its share of the busiest row. The dial knows positions only: 24 rows are the hours of a day, 7 the days of a week, 12 the months of a year. `shade` marks a span, and `ticks` says which positions carry their number.
