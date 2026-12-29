# PhoneNav

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-chess, kol-fxr
- **Drawn by:** MobileWork, PhoneCaption, PhoneCard, PhoneChips, PhoneFigures, PhoneFootBar, PhoneHero, PhoneLayout, PhoneListRow, PhonePress, PhoneScreen, PhoneSection and 6 more, which reach kol-branding, kol-foundry, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Frame.jsx` |
| 3 | 1 | `kol-fxr/src/editor/KolboxView.jsx` |

## Import

```jsx
import { PhoneNav } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Frame.jsx`:

```jsx
<PhoneNav ariaLabel="Places" onNavigate={go}
            items={[...SCREENS.map((s) => ({ path: path(s.at), label: s.label, icon: s.icon, selected: s.at === placeOf(screen) })),
              { id: 'settings', label: 'Settings', icon: 'nav-settings', onPress: () => openSettings() }]} />
```

From `kol-fxr/src/editor/KolboxView.jsx`:

```jsx
<PhoneNav shown={shown} />
```
