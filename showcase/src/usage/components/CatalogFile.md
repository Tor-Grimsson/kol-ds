# CatalogFile

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/library/LibraryFile.jsx` |

## Import

```jsx
import { CatalogFile } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/library/LibraryFile.jsx`:

```jsx
<CatalogFile
      back={back}
      title={file.name}
      subtitle={`${chrome}${file.group ? ` — ${file.group}` : ''}${file.sub ? ` › ${file.sub}` : ''}`}
      sections={[
        { title: 'Description', text: `A shipped ${chrome} file. Open loads it in its chrome; Duplicate makes it yours.` },
        { ti
```

From `kol-fxr/src/editor/library/LibraryFile.jsx`:

```jsx
<CatalogFile back={back} title="File not found" subtitle={slug} data-library-file />
```
