# MobileSectionHeader

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr
- **Drawn by:** HomePhone, MobileSettingsRow, ScreenActivity, ScreenFile, ScreenLogIn, ScreenMirror, ScreenSearch, ScreenSettings, which reach kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |

## Import

```jsx
import { MobileSectionHeader } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileSectionHeader onClick={noop}>Drafts</MobileSectionHeader><MobileSectionHeader large>Your plans</MobileSectionHeader></Part>
      <Part name="SearchInput" className="px-5"><Input type="search" value="" onChange={noop} placeholder="Find files or folders" aria-label="Find files or folders" />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileSectionHeader large>Your plans</MobileSectionHeader></Part>
      <Part name="SearchInput" className="px-5"><Input type="search" value="" onChange={noop} placeholder="Find files or folders" aria-label="Find files or folders" />
```
