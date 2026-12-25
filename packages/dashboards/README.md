# @kolkrabbi/kol-dashboards

The KOL **dashboards / analytics system** — lifted out of `@kolkrabbi/kol-component` into its own package because it's a shared capability consumed by multiple apps (every repo with a metrics/analytics view), and it versions on its own cadence.

Hand-rolled SVG visualisations (**no d3**), a card family and a responsive dashboard grid.

## What's in the box

| Import | What |
| --- | --- |
| `Card`, `RankedList`, `StatTiles`, `DetailsOverlay` | the card set — metric's look, for any dashboard (0.9.0) |
| `DashMetricCard`, `DashChartCard`, `DashStackedBarCard` | the card family |
| `LineChart`, `DonutChart`, `Sparkline`, `Heatmap`, `Histogram`, `ScatterPlot` | SVG chart primitives |
| `DashboardGrid`, `GridCard` | responsive grid (container queries) |
| `RANGES`, `DEPLOY_STATE_COLORS`, `PALETTE`, `formatB2Size`, `timeAgo`, … | view-level tokens + formatters |

```js
import { Card, StatTiles } from '@kolkrabbi/kol-dashboards'
```

## The content-injection seam

Cards and charts are presentation only: **all data is injected** by the consumer, which owns the fetch or mock adapter. A `RANGES` import keeps the range→ms mapping single-sourced.

## Consumer requirements

- **CSS** ships in `@kolkrabbi/kol-theme` (`kol-components-dashboards.css`, in the theme aggregate) — this package ships JS only.
- Tailwind v4 `@source "…/node_modules/@kolkrabbi/kol-dashboards/src"` so utility classes used inside the components are generated — Tailwind skips `node_modules` when scanning, so without this line the grid/card layouts collapse.
