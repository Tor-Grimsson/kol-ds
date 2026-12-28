# FileTable

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-fxr, kol-monitor
- **Drawn by:** Table, which reach kol-branding, kol-chess, kol-hq, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/layout/Table.jsx` |
| 3 | 1 | `kol-monitor/src/pages/HomePage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/LibraryPage.jsx` |

## Import

```jsx
import { FileTable } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-monitor/src/pages/HomePage.jsx`:

```jsx
<FileTable rows={cards.map((c) => ({ ...c, icon: c.mark?.icon }))} sort={sort} {...verbs} />
```

From `kol-fxr/src/editor/layout/Table.jsx`:

```jsx
<FileTable rows={shown} {...props} />
```

From `kol-monitor/src/pages/LibraryPage.jsx`:

```jsx
<FileTable rows={cards.map((c) => ({ ...c, icon: c.mark?.icon }))} sort={sort} {...v} />
```
