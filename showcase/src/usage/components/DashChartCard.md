# DashChartCard

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 6 across 2 files in 2 apps
- **Weighted inbound:** 7★ across 2 edges — 1×4★ · 1×3★
- **Used in:** kol-chess, kol-website
- **Drawn by:** MetricsDashboard

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardMetrics.jsx` |

## Import

```jsx
import { DashChartCard } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashChartCard
              title="Results"
              subtitle={`all ${stats.totals.games.toLocaleString()} games`}
              footer={`score ${formatPercent(stats.totals.scorePct)} (draws = ½)`}
            >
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

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashChartCard
              title="How games end"
              subtitle="termination method"
              footer={`wins: ${stats.terminations.wins[0]?.method} ${formatPercent(pctOf(stats.terminations.wins, stats.terminations.wins[0]))} · losses: ${stats.terminations.losses[0]?.method} ${formatPercent(pctOf(sta
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashChartCard
              title="Time classes"
              subtitle="games and win rate per format"
              footer={stats.timeClasses
                .map((t) =>
```
