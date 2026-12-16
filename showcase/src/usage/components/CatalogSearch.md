# CatalogSearch

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr
- **Drawn by:** SearchPage, which reach kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |

## Import

```jsx
import { CatalogSearch } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<CatalogSearch {...s.results} onOpen={openHit}
          card={(item) => (item.folderCard
            ? <ContentCard file={{ id: item.id, name: item.title, icon: 'folder' }} meta={<span>Edited {ago(item.modified)}</span>} onOpen={() => openHit(item)} />
```
