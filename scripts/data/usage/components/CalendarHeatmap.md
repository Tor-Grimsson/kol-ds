# CalendarHeatmap

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** charts
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 3 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-chess, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Sections11.jsx` |

## Import

```jsx
import { CalendarHeatmap } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<CalendarHeatmap days={days} end={new Date(Number(year), 11, 31)} color={SERIES} label="games" />
```

From `kol-website/apps/metric/src/dashboard/Sections11.jsx`:

```jsx
<CalendarHeatmap days={days} color={C.green} weeks={md ? 53 : 26} />
```
