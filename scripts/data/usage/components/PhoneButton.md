# PhoneButton

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 5 across 3 files in 1 apps
- **Weighted inbound:** 10★ across 3 edges: 1×4★ · 2×3★
- **Used in:** kol-fxr
- **Drawn by:** HomePhone, MobileSettingsRow, PhoneTopBar, ScreenActivity, ScreenFile, ScreenMirror, ScreenSearch, which reach kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/phone/PhoneParts.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |

## Import

```jsx
import { PhoneButton } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<PhoneButton icon="hand" label="Grab" pressed={grab} onClick={() => { setAppSetting('grab', !getAppSettings().grab); if (!grab) setRest('labs', 'min') }} />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<PhoneButton icon="arrow-left" label="Back to Morph" onClick={endEdit} />
```

From `kol-fxr/src/editor/phone/PhoneParts.jsx`:

```jsx
<PhoneButton icon={tr.playing ? 'pause' : 'play'} label={tr.playing ? 'Pause' : 'Play'} onClick={() => transport.toggle()} />
```

From `kol-fxr/src/editor/phone/PhoneParts.jsx`:

```jsx
<PhoneButton icon="undo" label="Undo" disabled={!canUndo} onClick={labsAction('undo')} />
```

From `kol-fxr/src/editor/phone/PhoneParts.jsx`:

```jsx
<PhoneButton icon="redo" label="Redo" disabled={!canRedo} onClick={labsAction('redo')} />
```
