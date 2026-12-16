# BrowserTopBar

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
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
import { BrowserTopBar } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<BrowserTopBar
          /* plan 93 2.2 (his pictures 08 and 09): the arrows on every place; a folder's bar names where it lies (Home),
             its own name large under it; a list over the files (Recents and the kinds) names itself in the bar */
          nav={{ back: trail.at >
```

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<BrowserTopBar
        crumbs={['Library', ...(slug != null ? [file?.name ?? 'File not found'] : [])]}
      />
```

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<BrowserTopBar crumbs={['Media']} />
```
