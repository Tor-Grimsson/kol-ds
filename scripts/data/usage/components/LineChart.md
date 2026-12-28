# LineChart

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** charts
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/TopStats.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardMetrics.jsx` |

## Import

```jsx
import { LineChart } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<LineChart showArea showDots={line.length === 1} height={height}
      series={[{ color: PALETTE[2], data: line.map((p) => ({ x: dayLabel(p.x), y: p.y })) }]}
      yLabels={high > low ? [low - clear, (low + high) / 2, high + clear].map((v) => String(Math.round(v))) : [String(low)]}
      xLabels={(line.length > 2 ? [line[0], line[line.length >> 1], line.at(-1)] : line).map((p) => dayLabel(p.x))} />
```

From `kol-website/apps/metric/src/dashboard/TopStats.jsx`:

```jsx
<LineChart series={dailyToSeries(traffic)} height={420} showArea />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<LineChart series={[{ data: series.map((d) => ({ y: d.pageviews })), color: 'var(--kol-palette-green)', fill: true }]} height={200} showArea />
```
