# DashChartCard

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Real-world usages found:** 3 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-chess, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardMetrics.jsx` |

## Import

```jsx
import { DashChartCard } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashChartCard
              title="Activity"
              subtitle="games per month"
              footer={`busiest: ${monthLabel(stats.activity.busiestMonth?.[0])} — ${stats.activity.busiestMonth?.[1].toLocaleString()} games`}
            >
              <Heatmap
                data={stats.activity.grid}
                rows={stats.activity.years}
                cols={MONTHS}
                colorScale={[BLUE, YELLOW]}
                fill
              />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<DashChartCard title="Pageviews" subtitle={`Last ${data.range} days`} icon="trending-up" metricLabel="Total" currentValue={nf(t.pageviews)}>
            {series.length > 0
              ? <LineChart series={[{ data: series.map((d) => ({ y: d.pageviews })), color: 'var(--kol-palette-green)', fill: true }]} height={200} showArea />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashChartCard
              title="Rating over time"
              subtitle={`${stats.dominantClass} · monthly closing rating`}
              badge={`peak ${stats.rating.peak?.rating}`}
              footer={`${stats.rating.games.toLocaleString()} rated ${stats.dominantClass} games across ${stats.rating.series.length} months`}
            >
              <LineChart
                data={stats.rating.series.map((p) => ({ x: p.x, y: p.y }))}
                height={220}
                showArea
                xLabels={stats.activity.years.filter((_, i) => i % 2 === 0)}
              />
```
