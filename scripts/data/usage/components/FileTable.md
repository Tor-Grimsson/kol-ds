# FileTable

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 4 files in 3 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-foundry, kol-fxr, kol-monitor
- **Drawn by:** Table, which reach kol-branding, kol-chess, kol-chrome-vcap, kol-hq, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 3 | 1 | `kol-fxr/src/editor/layout/Table.jsx` |
| 3 | 1 | `kol-monitor/src/pages/HomePage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/LibraryPage.jsx` |

## Import

```jsx
import { FileTable } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<FileTable rows={shown} sort={sort === 'name' ? 'name' : 'modified'} onOpen={open} columns={[
        { accessor: 'name' },
        { accessor: 'modified', render: (p) => (section === 'trash' ? 'In trash' : agoLong(p.updated)) },
        { accessor: 'created', render: (p) => agoLong(p.created ?? p.updated) },
      ]} />
```

From `kol-monitor/src/pages/HomePage.jsx`:

```jsx
<FileTable rows={cards.map((c) => ({ ...c, size: formatSize(c.file.bytes) }))} sort={controls.sort.value} onSort={controls.sort.onChange} {...v} />
```

From `kol-fxr/src/editor/layout/Table.jsx`:

```jsx
<FileTable rows={shown} {...props} />
```

From `kol-monitor/src/pages/LibraryPage.jsx`:

```jsx
<FileTable rows={cards} sort={controls.sort.value} {...v} />
```
