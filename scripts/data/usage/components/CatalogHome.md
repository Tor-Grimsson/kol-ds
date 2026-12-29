# CatalogHome

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 4 files in 3 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-foundry, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 1 | `kol-monitor/src/pages/HomePage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/LibraryPage.jsx` |

## Import

```jsx
import { CatalogHome } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-monitor/src/pages/HomePage.jsx`:

```jsx
<CatalogHome
        topBar={<BrowserTopBar nav={nav(navigate)} crumbs={[view === 'recent' ? 'Recents' : 'Saved']}
          actions={home.actions.map((a) => <Button key={a.id} size="md" radius="full" onClick={a.onClick} data-create-pill={a.id}>{a.label}</Button>)} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<CatalogHome sidebar={rail} topBar={topBar} title={TITLE[section]} glyph={<IconLoader name={NAV.find(([id]) => id === section)[1]} size={40} />
```

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<CatalogHome
      sidebar={rail}
      topBar={topBar}
      /* a list's top (plan 93 2.2, pictures 09 and 10): one 24 row 20 under the bar, the filters and the view buttons at
         its right (no tabs, his ruling 2026-12-04: fxr has no shared lists); Trash's tabs (plan 94 1.4, Figma's Files and
         Folders) at its left. Else the title row */
      listTop={listTop}
      lead={place === 'trash' && <TabsRow variant="chip" size="xs" value={trashTab} onChange={(t) => { setTrashTab(t); setSel(new Set()) }} tabs={[{ id: 'files', label: 'Files' }, { id: 'folders', label: 'Folders' }]} />
```

From `kol-monitor/src/pages/LibraryPage.jsx`:

```jsx
<CatalogHome
        topBar={<BrowserTopBar nav={nav(navigate)} crumbs={['Library']} />
```
