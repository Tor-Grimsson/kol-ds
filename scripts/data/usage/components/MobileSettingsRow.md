# MobileSettingsRow

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 4 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-fxr
- **Drawn by:** HomePhone, ScreenActivity, ScreenFile, ScreenLogIn, ScreenMirror, ScreenSearch, ScreenSettings, SettingsAccount, which reach kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |

## Import

```jsx
import { MobileSettingsRow } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileSettingsRow label="Notifications"><Switch size="touch" aria-label="Notifications" checked={on} onChange={setOn} />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileSettingsRow label="Filter"><MenuDropdown ariaLabel="Filter" options={[{ value: 'All', label: 'All' }, { value: 'Unread', label: 'Unread' }]} value={choice} onChange={setChoice} />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileSettingsRow label="Clear cache" tone="muted" />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<MobileSettingsRow label="Delete account" tone="error" />
```
