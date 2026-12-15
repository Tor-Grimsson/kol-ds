# MobileScreen

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr
- **Drawn by:** HomePhone, MobileSettingsRow, ScreenActivity, ScreenFile, ScreenLanding, ScreenLogIn, ScreenMirror, ScreenSearch, ScreenSettings

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/app/GatePhone.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |

## Import

```jsx
import { MobileScreen } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/app/GatePhone.jsx`:

```jsx
<MobileScreen data-gate-phone={screenOf(path)}>
      <div className="absolute inset-0 flex flex-col justify-center gap-8 px-6">
        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-2 text-[15px] leading-5 text-oq-64">{place && <Icon name={place.icon} />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileScreen><MobileLargeTitle className="absolute top-[58px] left-[22px]">Recents</MobileLargeTitle></MobileScreen></Phone>
      <Phone name="AppFloatNav phone"><AppFloatNav variant="phone" labels items={TABS} currentPath="/home" onNavigate={noop} />
```
