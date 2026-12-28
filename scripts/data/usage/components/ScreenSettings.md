# ScreenSettings

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-chess, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Frame.jsx` |
| 3 | 1 | `kol-fxr/src/editor/app/SettingsHost.jsx` |

## Import

```jsx
import { ScreenSettings } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/screens/Frame.jsx`:

```jsx
<ScreenSettings account={false} onClose={closeSettings}
            sections={[
              ['Display', [['Mode', <ToggleGroup key="mode" ariaLabel="Mode" options={[{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }]} value={theme.isDark ? 'dark' : 'light'} onChange={(v) => { if ((v === 'dark') !== theme.isDark) theme.toggle() }} />
```

From `kol-fxr/src/editor/app/SettingsHost.jsx`:

```jsx
<ScreenSettings onClose={close} tab={open.tab} />
```
