# MobileFileList

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-monitor`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-monitor
- **Drawn by:** HomePhone, HomeSections, MobileFiles, MobileSettingsRow, MobileStart, ScreenActivity, ScreenFile, ScreenMirror, ScreenSearch, which reach kol-chess, kol-foundry, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/pages/PatchPage.jsx` |

## Import

```jsx
import { MobileFileList } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-monitor/src/pages/PatchPage.jsx`:

```jsx
<MobileFileList files={list.map((f) => rowOf(f, saved ? f.fileType : shippedType(f)))} onOpen={(r) => go(r.file)} />
```
