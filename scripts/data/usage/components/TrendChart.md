# TrendChart

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** charts
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |

## Import

```jsx
import { TrendChart } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<TrendChart metric={{ key: metric, label: head.title, fmt: head.fmt }} color={head.color} unit="month" height="fill" fit
            series={[{ buckets: points.map((p) => monthStart(p.x)), values: points.map((p) => p.y) }]}
            period={{ start: points.length ? monthStart(points[0].x) : 0, end: points.length ? nextMonth(points.at(-1).x) : 0 }}
            onPick={onMonth && ((ms) => onMonth(toMonth(ms)))} />
```
