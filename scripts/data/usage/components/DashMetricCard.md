# DashMetricCard

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-website`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/record/src/components/DashboardMetrics.jsx` |

## Import

```jsx
import { DashMetricCard } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<DashMetricCard label="Pageviews" value={nf(t.pageviews)} delta={`last ${data.range} days`} borderColor="var(--kol-palette-green)"
              sparkline={series.length > 2 ? <Sparkline data={series.map((d) => d.pageviews)} height={24} fill color="var(--kol-palette-green)" />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<DashMetricCard label="Visitors" value={nf(t.visitors)} delta={`last ${data.range} days`} borderColor="var(--kol-palette-blue)"
              sparkline={series.length > 2 ? <Sparkline data={series.map((d) => d.visitors)} height={24} fill color="var(--kol-palette-blue)" />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<DashMetricCard label="Visits" value={nf(t.visits)} delta={`last ${data.range} days`} borderColor="var(--kol-palette-purple)" />
```
