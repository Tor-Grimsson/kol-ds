# PhoneNav

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess, kol-fxr
- **Drawn by:** AppShell, PhoneLayout, which reach kol-branding, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Frame.jsx` |
| 3 | 1 | `kol-fxr/src/docs/DocsPage.jsx` |
| 3 | 1 | `kol-fxr/src/editor/KolboxView.jsx` |

## Import

```jsx
import { PhoneNav } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Frame.jsx`:

```jsx
<PhoneNav ariaLabel="Places" onNavigate={(to) => { setMore(false); go(to) }}
            items={[
              ...SCREENS.slice(0, IN_BAR).map((s) => ({ path: path(s.at), label: s.label, icon: s.icon, selected: !more && s.at === placeOf(screen) })),
              { id: 'more', label: 'More', icon: 'more', selected: more || SCREENS.slice(IN_BAR).some((s) => s.at === screen), onPress: () => setMore((o) => !o) },
            ]} />
```

From `kol-fxr/src/docs/DocsPage.jsx`:

```jsx
<PhoneNav items={places()} currentPath={FRONT} onNavigate={go} />
```

From `kol-fxr/src/editor/KolboxView.jsx`:

```jsx
<PhoneNav shown={shown} />
```
