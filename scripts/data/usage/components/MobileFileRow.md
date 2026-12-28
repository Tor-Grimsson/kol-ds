# MobileFileRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-fxr
- **Drawn by:** HomePhone, MobileSettingsRow, ScreenActivity, ScreenFile, ScreenLogIn, ScreenMirror, ScreenSearch, ScreenSettings, which reach kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |

## Import

```jsx
import { MobileFileRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileFileRow glyph="desktop" name="◇  typelab--kol-ds-ui" sub="kol-ds-ui [library files]" starred onLongPress={noop} />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileFileRow variant="card" glyph="desktop" name="Untitled" />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileFileRow variant="card" glyph="desktop" name="❖ library--atlas" sub="atlas" />
```
