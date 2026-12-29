# Files

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** none
- **Tags:** `used-by/kol-branding` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-branding, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/identity/App.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/ScreenHome.jsx` |

## Import

```jsx
import { Files } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/ScreenHome.jsx`:

```jsx
<Files at={at} files={rows.filter((f) => f.shown)} folders={folders} controls={controls} verbs={verbs} folderMenu={folderMenu} more={more} onOpen={open} onCopy={onCopy} />
```

From `kol-branding/apps/brand/src/identity/App.jsx`:

```jsx
<Files />
```
