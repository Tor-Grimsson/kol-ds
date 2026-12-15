# DonutChart

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** charts
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges — 1×4★
- **Used in:** kol-chess
- **Drawn by:** MetricsDashboard

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-chess/src/stats/StatsPage.jsx` |

## Import

```jsx
import { DonutChart } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DonutChart
                  size={150}
                  centerLabel={formatPercent(stats.totals.winPct)}
                  showLegend
                  segments={[
                    { label: 'Wins', value: stats.totals.win, color: GREEN },
                    { label: 'Draws', value: stats.totals.draw, color: BLUE },
                    { label: 'Losses', value: stats.totals.loss, color: RED }
                  ]}
                />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DonutChart
                  size={150}
                  centerLabel={stats.totals.games.toLocaleString()}
                  showLegend
                  segments={terminationSegments(stats.terminations.byMethod)}
                />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DonutChart
                  size={150}
                  centerLabel={stats.dominantClass}
                  showLegend
                  segments={stats.timeClasses.map((t, i) => ({
                    label: `${t.timeClass} (${t.games.toLocaleString()})`,
                    value: t.games,
                    color: [GREEN, YELLOW, BLUE, RED][i % 4]
                  }))}
                />
```
