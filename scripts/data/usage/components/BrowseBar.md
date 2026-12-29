# BrowseBar

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-chess
- **Drawn by:** BrowseControls, CatalogFrame, CatalogHome, which reach kol-foundry, kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |

## Import

```jsx
import { BrowseBar } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Games.jsx`:

```jsx
<BrowseBar count={`${held.length.toLocaleString('en')} ${held.length === 1 ? 'game' : 'games'}`} view={gamesView} onView={setView}
            sort={{ value: results.sort, options: results.sorts, dir: results.dir, onChange: (v) => results.onSort(v, results.sorts.find((s) => s.value === v)?.orders?.[0][0] ?? 'asc'), orders: now?.orders, onDir: (d) => results.onSort(results.sort, d) }} />
```
