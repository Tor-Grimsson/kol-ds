# MenuMore

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-chess
- **Drawn by:** ChartHead, which reach kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/FilterRow.jsx` |

## Import

```jsx
import { MenuMore } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/FilterRow.jsx`:

```jsx
<MenuMore align={align} label="More" items={[
        { key: 'reset', label: 'Reset filters', onClick: () => { setHalf(null); onChange(NO_FILTER) } },
        { key: 'export', label: 'Export', disabled: !games, onClick: () => downloadPgn(filterGames(games, filter), exportAs) },
      ]} />
```
