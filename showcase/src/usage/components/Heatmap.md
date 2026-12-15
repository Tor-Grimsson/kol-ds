# Heatmap

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** charts
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-chess, kol-website
- **Drawn by:** MetricsDashboard

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Sections11.jsx` |
| 3 | 1 | `kol-website/apps/web-cli/src/versions/e/pages.jsx` |

## Import

```jsx
import { Heatmap } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<Heatmap
                data={stats.activity.grid}
                rows={stats.activity.years}
                cols={MONTHS}
                colorScale={[BLUE, YELLOW]}
                fill
              />
```

From `kol-website/apps/metric/src/dashboard/Sections11.jsx`:

```jsx
<Heatmap data={data} rows={wide ? DAYS : HOURS} cols={wide ? HOURS : DAYS} colTick={wide ? 3 : 1} variant="dots" cellSize={wide ? 16 : 12} fill />
```

From `kol-website/apps/web-cli/src/versions/e/pages.jsx`:

```jsx
<Heatmap dates={data.map((x) => x.publishedAt)} />
```
