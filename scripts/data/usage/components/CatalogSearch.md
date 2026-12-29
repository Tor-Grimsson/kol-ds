# CatalogSearch

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 3 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor
- **Drawn by:** SearchPage, which reach kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 1 | `kol-monitor/src/pages/HomePage.jsx` |

## Import

```jsx
import { CatalogSearch } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Games.jsx`:

```jsx
<CatalogSearch key={kind} {...results} items={items} hits={hits} tabs={find.open ? results.tabs.map((t) => (t.id === 'games' && !players ? count : t)) : [count]}
            view={gamesView} onView={setView} stacked={!players} foldFilters columns={columns} onOpen={openItem}
            card={(i) => (i.game
              ? <GameCard game={i.game} onOpen={() => openItem(i)} onReview={() => review(i.game)} onSettings={() => setRailId(i.id)} />
```

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<CatalogSearch {...s.results} onOpen={openHit}
          card={(item) => (item.folderCard
            ? <ContentCard file={{ id: item.id, name: item.title, icon: 'folder' }} meta={<span>Edited {ago(item.modified)}</span>} onOpen={() => openHit(item)} />
```

From `kol-monitor/src/pages/HomePage.jsx`:

```jsx
<CatalogSearch {...find.results} defaultView="list" onOpen={openItem} flow={phone} listing={phone ? rowsOf(openItem) : undefined}
      columns={[{ header: 'Name', render: (i) => i.title }, { header: 'Kind', render: (i) => i.kind }]} />
```
