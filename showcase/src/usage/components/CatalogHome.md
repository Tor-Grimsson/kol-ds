# CatalogHome

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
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
import { CatalogHome } from '@kolkrabbi/kol-shell'
```

## Real usage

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
