# PhoneTopBar

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-fxr, kol-monitor
- **Drawn by:** HomePhone, MobileSettingsRow, ScreenActivity, ScreenFile, ScreenMirror, ScreenSearch

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-monitor/src/chassis/WorkScreen.jsx` |

## Import

```jsx
import { PhoneTopBar } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<PhoneTopBar ref={topRef} onBack={layer ? undefined : () =>
```

From `kol-monitor/src/chassis/WorkScreen.jsx`:

```jsx
<PhoneTopBar ref={bar} title={title} onBack={() => navigate('/')} more={menuOf(tools.filter((t) => !t.desk && !inFoot.includes(t.id)))} />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<PhoneTopBar ref={topRef} title={editingStep ? `Step ${editing + 1}` : (current?.label ?? 'Morph')} sub={editingStep ? stepLabel(steps[editing] ?? {}, editing) : (current ? `${MODE_TABS.find((t) =>
```
