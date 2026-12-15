# DashMetricCard

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 7 across 2 files in 2 apps
- **Weighted inbound:** 8★ across 2 edges — 2×4★
- **Used in:** kol-chess, kol-website
- **Drawn by:** MetricsDashboard

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-chess/src/stats/StatsPage.jsx` |
| 4 | 3 | `kol-website/apps/record/src/components/DashboardMetrics.jsx` |

## Import

```jsx
import { DashMetricCard } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashMetricCard
              label="Games played"
              value={stats.totals.games.toLocaleString()}
              delta={`${stats.totals.win.toLocaleString()}W · ${stats.totals.draw.toLocaleString()}D · ${stats.totals.loss.toLocaleString()}L`}
            />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<DashMetricCard label="Pageviews" value={nf(t.pageviews)} delta={`last ${data.range} days`} borderColor="var(--kol-palette-green)"
              sparkline={series.length > 2 ? <Sparkline data={series.map((d) => d.pageviews)} height={24} fill color="var(--kol-palette-green)" />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashMetricCard
              label="Win rate"
              value={formatPercent(stats.totals.winPct)}
              delta={`as White ${formatPercent(stats.colours.white.winPct)} · as Black ${formatPercent(stats.colours.black.winPct)}`}
              borderColor={GREEN}
            />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashMetricCard
              label={`Peak rating · ${stats.dominantClass}`}
              value={String(stats.rating.peak?.rating ?? '—')}
              delta={`${monthLabel(stats.rating.peak?.month)} · avg opponent ${stats.records.avgOpponentRating}`}
              borderColor={YELLOW}
              sparkline={<Sparkline data={stats.rating.series.map((p) => p.y)} height={28} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashMetricCard
              metrics={[
                {
                  label: 'Best win',
                  value: String(stats.records.bestWin?.opponent.rating ?? '—'),
                  delta: `vs ${stats.records.bestWin?.opponent.username} · ${monthLabel(stats.records.bestWin?.month)}`,
```
