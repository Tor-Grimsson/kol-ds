# MenuFilter

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-chess, kol-website
- **Drawn by:** CatalogSearch, which reach kol-fxr, kol-hq, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/FilterRow.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |

## Import

```jsx
import { MenuFilter } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/FilterRow.jsx`:

```jsx
<MenuFilter align={align} groups={groups} active={active} onPick={pick}
        onRemove={(f) => set({ [f.key]: cleared[f.key] })} onClear={() => set(cleared)} />
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<MenuFilter onPick={setFilterOpen} onClear={() =>
```
