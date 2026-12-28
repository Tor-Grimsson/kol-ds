# PhoneNav

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 4 files in 3 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor
- **Drawn by:** AppShell, which reach kol-branding, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Frame.jsx` |
| 3 | 1 | `kol-fxr/src/editor/KolboxView.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |
| 3 | 1 | `kol-monitor/src/chassis/AppFrame.jsx` |

## Import

```jsx
import { PhoneNav } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Frame.jsx`:

```jsx
<PhoneNav ariaLabel="Places" more="list" currentPath={pathname.replace(/\/$/, '') || path('')} onNavigate={(to) => navigate(to)}
            items={[...SCREENS.map((s) => ({ path: path(s.at), label: s.label, icon: s.icon })), { id: 'settings', label: 'Settings', icon: 'nav-settings', onPress: () => openSettings() }]} />
```

From `kol-monitor/src/chassis/AppFrame.jsx`:

```jsx
<PhoneNav ariaLabel="Places" currentPath={screen?.path ?? pathname} onNavigate={(to) => navigate(to)}
            items={[...SCREENS.map((s) => ({ path: s.path, label: s.label, icon: s.icon })), { id: 'settings', label: 'Settings', icon: 'nav-settings', onPress: () => openSettings() }]} />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<PhoneNav items={TABS} currentPath="/home" onNavigate={noop} />
```

From `kol-fxr/src/editor/KolboxView.jsx`:

```jsx
<PhoneNav path={path} shown={shown} />
```
