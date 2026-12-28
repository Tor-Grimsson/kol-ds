# DatabaseScreen

- **Package:** `@kolkrabbi/kol-database`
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
| 3 | 1 | `kol-chess/src/database/DatabaseHome.jsx` |

## Import

```jsx
import { DatabaseScreen } from '@kolkrabbi/kol-database'
```

## Real usage

From `kol-chess/src/database/DatabaseHome.jsx`:

```jsx
<DatabaseScreen
      adapter={engine}
      run={run}
      suggested={SUGGESTED}
      storageKey="kol-chess-sql"
      drawCell={drawCell}
      peekRow={peekRow}
      rowActions={rowActions}
      searchRows={[...SCREENS, ...DOCS].map((s) => ({ id: `page:${s.at}`, label: s.label, icon: s.icon, group: 'Pages', run: () => navigate(frame.path(s.at)) })).concat(
        HOW_TOS.map((h) => ({ id: h.at, label: h.title, hint: h.page, icon: 'book-open', group: 'Docs', run: () => navigate(frame.path(h.at)) })))}
    />
```
