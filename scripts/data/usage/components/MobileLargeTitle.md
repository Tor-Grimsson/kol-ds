# MobileLargeTitle

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr
- **Drawn by:** HomePhone, MobileSettingsRow, PhoneDeskOnly, PhonePage, PhoneRailPage, PhoneRow, ScreenActivity, ScreenFile, ScreenLogIn, ScreenMirror, ScreenSearch, ScreenSettings, which reach kol-chess, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |

## Import

```jsx
import { MobileLargeTitle } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileLargeTitle className="absolute top-[58px] left-[22px]">Recents</MobileLargeTitle></MobileScreen></Phone>
      <Phone name="PhoneNav"><PhoneNav items={TABS} currentPath="/home" onNavigate={noop} />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileLargeTitle>Recents</MobileLargeTitle></Part>
      <Part name="Avatar" className="px-4"><Avatar size="xs" initial="A" />
```
