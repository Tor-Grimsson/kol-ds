# CalendarHeatmap

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** charts
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Sections11.jsx` |

## Import

```jsx
import { CalendarHeatmap } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/Sections11.jsx`:

```jsx
<CalendarHeatmap days={days} color={C.green} weeks={md ? 53 : 26} />
```
