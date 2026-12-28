# PhoneValueRow

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/database/DatabaseHome.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsPage.jsx` |

## Import

```jsx
import { PhoneValueRow } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/database/DatabaseHome.jsx`:

```jsx
<PhoneValueRow label="Table" value={<span className="max-w-60 truncate">{reads[at].title}</span>} onClick={() => setPicking(true)} data-table-picker />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<PhoneValueRow label="Busiest month" value={`${monthLabel(stats.activity.busiestMonth?.[0])}, ${(stats.activity.busiestMonth?.[1] ?? 0).toLocaleString()}`} />
```
