# HomeRail

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 4 files in 4 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-chess, kol-foundry, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/ChessHomeRail.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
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

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<HomeRail title="typelab" account={null} searchLabel="Search projects" query={query} onQueryChange={setQuery}
        items={NAV.map(([id, icon, label, path]) => ({ id, icon, label, selected: section === id, onClick: () => navigate(path) }))}
        starredLabel="Pinned projects"
        starred={pinned.length > 0 ? pinned.map((p) => ({ id: p.id, icon: 'folder', label: p.name, onClick: () => openProject(p.id) })) : null} />
```

From `kol-monitor/src/pages/HomePage.jsx`:

```jsx
<HomeRail onSignIn={sign.open} onWalkthrough={walkthrough ? () => setTouring(true) : undefined} />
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
