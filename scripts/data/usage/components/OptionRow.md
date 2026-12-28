# OptionRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/shell/windows/WindowLayerEffects.jsx#L97`
- **Real-world usages found:** 5 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-fxr
- **Drawn by:** ColumnBrowser, HomePhone, MobileSettingsRow, PickerFill, PopoverStyles, ScreenActivity, ScreenFile, ScreenLogIn, ScreenMirror, ScreenSearch, ScreenSettings, StatusChip and 1 more, which reach kol-branding, kol-chess, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Styles.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/GenerateLetter.jsx` |

## Import

```jsx
import { OptionRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/properties/Styles.jsx`:

```jsx
<OptionRow key={s.id} as="button" size="xs" onClick={() => setEdit({ kind, id: s.id })} data-style-row={s.name} label={s.name}
          leading={kind === 'text' ? <span className="w-4 shrink-0 text-center" style={{ fontFamily: familyCssFor(s.value), fontWeight: s.value.weight }}>Ag</span> : swatch(s, palette)} />
```

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<OptionRow key={ex.code} as="button" size="xs" label={ex.code} hint={ex.desc} onClick={() => patchTransform({ expr: ex.code })} />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<OptionRow as="button" height={44} leading={<Avatar size="xs" initial="T" />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<OptionRow as="button" height={44} selected leading={<Avatar size="xs" initial="K" />
```

From `kol-fxr/src/typelab/GenerateLetter.jsx`:

```jsx
<OptionRow key={s.id} as="button" size="xs" label={s.label} data-source={s.id} onClick={() => bind(k, s.id)} />
```
