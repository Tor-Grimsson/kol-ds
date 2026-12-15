# DashboardGrid

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** layout
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/insights/InsightsPage.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |

## Import

```jsx
import { DashboardGrid } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<DashboardGrid layout="4-col">
          {/* ── KPI row ── */}
          <GridCard span="1x1">
            <DashMetricCard
              label="Games played"
              value={stats.totals.games.toLocaleString()}
              delta={`${stats.totals.win.toLocaleString()}W · ${stats.totals.draw.toLocaleString()}D · ${stats.totals.loss.toLocaleString()}L`}
            />
```

From `kol-chess/src/insights/InsightsPage.jsx`:

```jsx
<DashboardGrid layout="4-col">
```
