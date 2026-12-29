# MobileFileRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr
- **Drawn by:** HomePhone, HomeSections, MobileSettingsRow, ScreenActivity, ScreenFile, ScreenMirror, ScreenSearch, which reach kol-chess, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/HomePhone.jsx` |

## Import

```jsx
import { MobileFileRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/HomePhone.jsx`:

```jsx
<MobileFileRow key={f.id} name={f.name} sub={f.sub} src={f.cover} glyph={f.glyph} onClick={() => onOpen(f)} />
```
