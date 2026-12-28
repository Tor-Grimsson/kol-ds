# HomeRail

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 3 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/ChessHomeRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 1 | `kol-monitor/src/pages/HomePage.jsx` |

## Import

```jsx
import { HomeRail } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/ChessHomeRail.jsx`:

```jsx
<HomeRail
      title="Chess"
      mark={MARK}
      homeMenu={[
        ELSEWHERE.map(([label, href]) =>
```

From `kol-monitor/src/pages/HomePage.jsx`:

```jsx
<HomeRail onSignIn={() => setSigning(true)} onWalkthrough={walkthrough ? () => setTouring(true) : undefined} />
```

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<HomeRail
          mark={MARK}
          headAction={themeAction}
          dropType={FILES_TYPE}
          account={{ name: user?.name || user?.email || 'Not signed in', initial: (user?.name || user?.email)?.[0], picture: user?.picture ?? user?.avatar }}
          accountMenu={accountMenu}
          homeMenu={homeMenu}
          starred={starred}
          {...s.field}
          items={PLACES.map((p) => ({ ...p, selected: !s.open && p.id === place, onClick: p.run ?? (() => { leaveSearch(); setPlace(p.id) }), onDrop: DROPS[p.id], action: p.id === DRAFTS.id ? { label: 'New file', icon: 'plus', run: () => setNewKind('editor') } : undefined }))}
        />
```
