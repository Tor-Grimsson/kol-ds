# CatalogGrid

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Real-world usages found:** 3 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |

## Import

```jsx
import { CatalogGrid } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<CatalogGrid variant="kolbox" className={allFolders ? 'pr-8' : undefined}>{files.map((f) => (f.folder ? <FolderCard key={f.id} folder={f} {...cardProps} />
```

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<CatalogGrid variant="kolbox">{cards.map((f) => <FileCard key={f.id} file={f} onOpen={openCard} />
```

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<CatalogGrid variant="kolbox">{files.map((f) => <FileCard key={f.id} file={f} onOpen={page} onDownload={verbs.download} onSettings={(x) => setRailId(x.id)} onRemove={verbs.remove} onMenu={onMenu} />
```
