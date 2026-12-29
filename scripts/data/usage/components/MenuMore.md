# MenuMore

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess, kol-website
- **Drawn by:** ChartHead

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/FilterRow.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Cards.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |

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

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<MenuMore label="Graph settings" items={[
          { heading: 'Graph interval' },
          ...intervals.map((u) =>
```

From `kol-website/apps/metric/src/dashboard/Cards.jsx`:

```jsx
<MenuMore label="Break down by" minWidth={200} items={[{ heading: 'Break down by' }, ...[{ key: 'path', label: 'Path' }, { key: 'url', label: 'URL' }].map((o) => ({ key: o.key, label: o.label, current: o.key === by, checked: o.key === by, onClick: () => setBy(o.key) }))]} />
```
