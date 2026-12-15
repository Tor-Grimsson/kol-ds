# Sparkline

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** charts
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 3 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-chess, kol-website
- **Drawn by:** MetricsDashboard

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-website/apps/record/src/components/DashboardMetrics.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |

## Import

```jsx
import { Sparkline } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<Sparkline data={stats.rating.series.map((p) => p.y)} height={28} />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<Sparkline data={series.map((d) => d.pageviews)} height={24} fill color="var(--kol-palette-green)" />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<Sparkline data={series.map((d) => d.visitors)} height={24} fill color="var(--kol-palette-blue)" />
```
