# LineChart

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** charts
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-chess, kol-website
- **Drawn by:** MetricsDashboard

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
<LineChart
                data={stats.rating.series.map((p) => ({ x: p.x, y: p.y }))}
                height={220}
                showArea
                xLabels={stats.activity.years.filter((_, i) => i % 2 === 0)}
              />
```

From `kol-website/apps/metric/src/dashboard/TopStats.jsx`:

```jsx
<LineChart series={dailyToSeries(traffic)} height={420} showArea />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<LineChart series={[{ data: series.map((d) => ({ y: d.pageviews })), color: 'var(--kol-palette-green)', fill: true }]} height={200} showArea />
```
