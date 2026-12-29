# ChartHead

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-website`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-website/apps/metric/src/dashboard/TopStats.jsx` |

## Import

```jsx
import { ChartHead } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/TopStats.jsx`:

```jsx
<ChartHead title={metricOf(metric).label} view={view} views={viewsOf(metricOf(metric).label)} onView={setView} seriesOptions={COMBINED} picked={picked} onPicked={setPicked} />
```

From `kol-website/apps/metric/src/dashboard/TopStats.jsx`:

```jsx
<ChartHead title={pick.label} view={view} views={viewsOf(pick.label)} onView={setView} seriesOptions={COMBINED} picked={picked} onPicked={setPicked} />
```
