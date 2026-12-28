# RankedList

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 13 across 5 files in 2 apps
- **Weighted inbound:** 18★ across 5 edges: 3×4★ · 2×3★
- **Used in:** kol-chess, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-website/apps/metric/src/dashboard/Cards.jsx` |
| 4 | 4 | `kol-website/apps/metric/src/dashboard/Sections11.jsx` |
| 4 | 3 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Behaviours.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Recap.jsx` |

## Import

```jsx
import { RankedList } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/Cards.jsx`:

```jsx
<RankedList rows={ranked(data)} total={total} column={col} valueLabel={u ? 'Pageviews' : 'Visitors'} loading={loading} onPick={pick(onFilter)}
        empty={u ? 'No UTM-tagged visits in this period' : 'No data yet'} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<RankedList column="Opening" columns={RECORD_COLUMNS} rows={recordRows(o.played, 'family')} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<RankedList column="Variation" columns={RECORD_COLUMNS} rows={recordRows(o.variations, 'label')} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<RankedList column="Opponent" columns={RECORD_COLUMNS} rows={recordRows(opponents.frequent, 'username')} />
```

From `kol-website/apps/metric/src/dashboard/Behaviours.jsx`:

```jsx
<RankedList rows={rows} total={total} column={name} valueLabel="Events" loading={loading} limit={50} />
```
