# CatalogFrame

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 6 across 5 files in 3 apps
- **Weighted inbound:** 15★ across 5 edges: 5×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor
- **Drawn by:** CatalogHome, DocsArticle, which reach kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |
| 3 | 1 | `kol-chess/src/screens/Home.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 1 | `kol-monitor/src/pages/HomePage.jsx` |

## Import

```jsx
import { CatalogFrame } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<CatalogFrame sidebar={rail}>
        {topBar}
        <CatalogSearch {...s.results} onOpen={openHit}
          card={(item) => (item.folderCard
            ? <ContentCard file={{ id: item.id, name: item.title, icon: 'folder' }} meta={<span>Edited {ago(item.modified)}</span>} onOpen={() => openHit(item)} />
```

From `kol-chess/src/screens/Games.jsx`:

```jsx
<CatalogFrame sidebar={<ChessHomeRail at="games" games={games} byId={byId} onLoad={load} />
```

From `kol-monitor/src/pages/HomePage.jsx`:

```jsx
<CatalogFrame sidebar={<HomeRail onSignIn={() => setSigning(true)} onWalkthrough={walkthrough ? () => setTouring(true) : undefined} />
```

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<CatalogFrame>
      <BrowserTopBar
        crumbs={['Library', ...(slug != null ? [file?.name ?? 'File not found'] : [])]}
      />
```

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<CatalogFrame>
      <BrowserTopBar crumbs={['Media']} />
```
