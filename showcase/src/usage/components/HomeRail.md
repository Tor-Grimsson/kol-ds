# HomeRail

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |

## Import

```jsx
import { HomeRail } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<HomeRail
          mark={MARK}
          headAction={{ icon: 'bell', label: 'Inbox' }}
          dropType={FILES_TYPE}
          account={{ name: user?.name || user?.email || 'Not signed in', initial: (user?.name || user?.email)?.[0], picture: user?.picture ?? user?.avatar }}
          accountMenu={accountMenu}
          homeMenu={homeMenu}
          starred={starred}
          query={query}
          onQueryChange={setQuery}
          recent={recent}
          items={PLACES.map((p) => ({ ...p, selected: p.id === place, onClick: p.run ?? (() => setPlace(p.id)), onDrop: DROPS[p.id], action: p.id === DRAFTS.id ? { label: 'New file', icon: 'plus', run: create } : undefined }))}
        />
```
