# RailSwitcher

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Origin:** `kol-fxr/src/editor/nav/RailSwitcher.jsx`
- **Real-world usages found:** 5 across 4 files in 3 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/docs/DocsPage.jsx` |
| 3 | 1 | `kol-chess/src/screens/Frame.jsx` |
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

From `kol-fxr/src/docs/DocsPage.jsx`:

```jsx
<RailSwitcher markLabel="fxr" onMark={() => leave('/home')} items={[DOCS]} value={FRONT} />
```

From `kol-monitor/src/chassis/AppFrame.jsx`:

```jsx
<RailSwitcher ref={mark} mark={MARK} markOpen={menu} onMark={() => setMenu((o) => !o)} markLabel="Main menu"
            items={SCREENS.map((s) => ({ value: s.path, icon: s.icon, label: s.label }))}
            foot={[...(session ? [{ value: 'media', icon: 'image', label: 'Media' }] : []), { value: 'settings', icon: 'settings-01', label: 'Settings' }]}
            value={shown ? 'settings' : screen?.path}
            onSelect={(r) => (r.value === 'settings' ? openSettings() : r.value === 'media' ? setMedia(true) : navigate(r.value))} />
```

From `kol-fxr/src/docs/DocsPage.jsx`:

```jsx
<RailSwitcher ref={mark} markOpen={open} onMark={() => setOpen((o) => !o)} items={TILES} foot={FOOT} value={FRONT} onSelect={(r) => go(r.value)} />
```

From `kol-fxr/src/editor/KolboxView.jsx`:

```jsx
<RailSwitcher ref={mark} markOpen={open} onMark={() =>
```
