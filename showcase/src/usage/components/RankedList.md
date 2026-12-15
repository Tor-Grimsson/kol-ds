# RankedList

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-website`
- **Real-world usages found:** 9 across 3 files in 1 apps
- **Weighted inbound:** 11★ across 3 edges — 2×4★ · 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-website/apps/metric/src/dashboard/Cards.jsx` |
| 4 | 4 | `kol-website/apps/metric/src/dashboard/Sections11.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Behaviours.jsx` |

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

From `kol-website/apps/metric/src/dashboard/Behaviours.jsx`:

```jsx
<RankedList rows={rows} total={total} column={name} valueLabel="Events" loading={loading} limit={50} />
```

From `kol-website/apps/metric/src/dashboard/Cards.jsx`:

```jsx
<RankedList rows={ranked(data)} total={total} column={col} valueLabel={val} loading={loading} onPick={pick(onFilter)} />
```

From `kol-website/apps/metric/src/dashboard/Cards.jsx`:

```jsx
<RankedList rows={ranked(data)} total={total} column={col} loading={loading} onPick={pick(onFilter)} />
```

From `kol-website/apps/metric/src/dashboard/Sections11.jsx`:

```jsx
<RankedList rows={pkgs.map((p) => ({ key: p.name, label: p.name, value: p.components, unit: 'components' }))} total={REPO.components} column="Package" valueLabel="Components" limit={20} />
```
