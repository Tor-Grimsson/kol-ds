# PageDocked

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Stats.jsx` |

## Import

```jsx
import { PageDocked } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Stats.jsx`:

```jsx
<PageDocked title="Statistics" data-b-region="stats"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {scopes.length > 0 && <StatsScope scopes={scopes} value={filter.timeClass} onChange={(timeClass) => setFilter({ ...filter, timeClass })} />
```
