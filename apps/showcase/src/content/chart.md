---
title: Chart
description: The charts a dashboard is built from, in a card with its totals.
related: [Table, Card]
source: packages/dashboards/src/cards/TopStats.jsx
parts:
  - TopStats
  - Histogram
  - LineChart
  - TrendChart
  - ChartHead
  - ChartWithLegend
  - Legend
  - WeeklyBars
  - FunnelChart
  - Heatmap
  - CalendarHeatmap
  - DonutChart
  - ScatterPlot
  - Sparkline
  - WorldMap
  - JourneyExplorer
  - ProportionBar
examples:
  - card
  - line
  - trend
  - weekly-bars
  - funnel
  - heatmap
  - calendar
  - donut
  - scatter
  - sparkline
  - world-map
  - journey
  - proportion
tags:
  - domain/components
---

```jsx
import { Histogram, TopStats } from '@kolkrabbi/kol-dashboards'

<TopStats variant="realtime" selected={picked} onSelect={setPicked} items={[{ key: 'visitors', label: 'Visitors', value: '2,916' }]}>
  <Histogram data={[{ range: 'Jan', count: 186 }]} />
</TopStats>
```

TopStats is the card: its totals stand in the header, and pressing one shows its series in the chart under it. Every chart below fits inside it.
