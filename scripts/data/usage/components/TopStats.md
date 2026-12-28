# TopStats

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-chess, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |

## Import

```jsx
import { TopStats } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<TopStats variant="colour" columns="grid-cols-3" selected={metric} onSelect={onMetric}
          items={[
            { key: 'stat-games', label: 'Games played', value: totals.games.toLocaleString(), color: HEAD['stat-games'].color, note: `${totals.win.toLocaleString()}W, ${totals.draw.toLocaleString()}D, ${
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<TopStats variant={tiles} period={period} comparison={comparison} unit={unit} filters={allFilters} metric={metric} setMetric={setMetric} onPickBucket={onPickBucket} weekStart={weekStart} traffic={lv?.siteData?.dailyVisits} deploys={liveDeploys} />
```
