# RailSwitcher

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-monitor`
- **Origin:** `kol-fxr/src/editor/nav/RailSwitcher.jsx`
- **Real-world usages found:** 4 across 4 files in 4 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-chess, kol-foundry, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Frame.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/KolboxView.jsx` |
| 3 | 1 | `kol-monitor/src/chassis/AppFrame.jsx` |

## Import

```jsx
import { RailSwitcher } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/Frame.jsx`:

```jsx
<RailSwitcher ref={mark} markOpen={menu} onMark={() => setMenu((o) => !o)} markLabel="Main menu" markIcon="chess-knight"
            items={SCREENS.map((s) => ({ value: path(s.at), icon: s.icon, label: s.label }))}
            foot={[{ value: 'settings', icon: 'nav-settings', label: 'Settings' }]}
            value={open ? 'settings' : path(placeOf(screen))}
            onSelect={(r) => (r.value === 'settings' ? openSettings() : go(r.value))} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<RailSwitcher ref={mark} markIcon="letter-a" markOpen={markOpen} onMark={() => setMarkOpen((o) => !o)}
          items={[{ value: 'home', icon: 'home', label: 'Home' }, ...NAV.map((v) => ({ value: v.id, icon: v.icon, label: v.label }))]}
          foot={[{ value: 'settings', icon: 'gear', label: 'Settings' }]}
          value={isDesign ? 'design' : view} onSelect={goSpace} />
```

From `kol-fxr/src/editor/KolboxView.jsx`:

```jsx
<RailSwitcher ref={mark} markOpen={open} onMark={() =>
```

From `kol-monitor/src/chassis/AppFrame.jsx`:

```jsx
<RailSwitcher ref={mark} mark={MARK} markOpen={menu} onMark={() => setMenu((o) => !o)} markLabel="Main menu"
            items={SCREENS.map((s) => ({ value: s.path, icon: s.icon, label: s.label }))}
            foot={[...(session ? [{ value: 'media', icon: 'image', label: 'Media' }] : []), { value: 'settings', icon: 'settings-01', label: 'Settings' }]}
            value={shown ? 'settings' : screen?.path}
            onSelect={(r) => (r.value === 'settings' ? openSettings() : r.value === 'media' ? setMedia(true) : navigate(r.value))} />
```
