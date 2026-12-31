# @kolkrabbi/kol-dashboards

The KOL **dashboards / analytics system**: lifted out of `@kolkrabbi/kol-component` into its own package because it's a shared capability consumed by multiple apps (every repo with a metrics/analytics view), and it versions on its own cadence.

SVG visualisations, a card family and a responsive dashboard grid. Their [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/04-metric/01-overview.md) stand on the Metric page.

## What's in the box

| Import | What |
| --- | --- |
| `Card`, `RankedList`, `StatTiles`, `DetailsOverlay` | the card set: metric's look, for any dashboard (0.9.0) |
| `DashMetricCard`, `DashChartCard`, `DashStackedBarCard` | the card family |
| `LineChart`, `DonutChart`, `Sparkline`, `Heatmap`, `Histogram`, `ScatterPlot` | SVG chart primitives |
| `CalendarHeatmap`, `RadialBars`, `LineageChart` | a year of days, counts around a dial, things on a time axis and the lines between them |
| `DashboardBar` | the row over the cards, one row of chips on mobile |
| `DashboardGrid`, `GridCard` | responsive grid (container queries) |
| `RANGES`, `DEPLOY_STATE_COLORS`, `PALETTE`, `formatB2Size`, `timeAgo`, … | view-level tokens + formatters |

```js
import { Card, StatTiles } from '@kolkrabbi/kol-dashboards'
```

## The content-injection seam

Who fetches, and where the periods come from: [Metric rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/04-metric/01-overview.md).

## Consumer requirements

- **CSS** ships in `@kolkrabbi/kol-theme` (`kol-components-dashboards.css`, in the theme aggregate): this package ships JS only.
- Tailwind v4 `@source "…/node_modules/@kolkrabbi/kol-dashboards/src"` so utility classes used inside the components are generated: Tailwind skips `node_modules` when scanning, so without this line the grid/card layouts collapse.
