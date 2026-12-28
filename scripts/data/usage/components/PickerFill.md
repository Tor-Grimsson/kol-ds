# PickerFill

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** none
- **Tags:** `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-mirror`
- **Real-world usages found:** 9 across 5 files in 3 apps
- **Weighted inbound:** 15★ across 5 edges: 5×3★
- **Used in:** kol-branding, kol-fxr, kol-mirror
- **Drawn by:** DeckSections, PaletteGenerator, TemplateWindow

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 3 | 2 | `kol-fxr/src/editor/ui/PopoverPaint.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/VariantControls.jsx` |

## Import

```jsx
import { PickerFill } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/ColorLab.jsx`:

```jsx
<PickerFill variant="hex" color={s.hex} label="Edit color" title="Edit color" modes placement="top-start" alpha={false}
            className="kol-lab-hex"
            trigger={<span className="kol-mono-12 px-2 py-1">{s.hex}</span>}
            onChange={(hex) => isHex(hex.slice(0, 7)) && onEdit(hex.slice(0, 7).toUpperCase())} />
```

From `kol-mirror/src/components/mirror/VariantControls.jsx`:

```jsx
<PickerFill
                variant="hex"
                color={params[ctrl.key] ?? ctrl.default}
                onChange={(c) => onParamChange(ctrl.key, c)}
                defaultValue={ctrl.default}
              />
```

From `kol-fxr/src/editor/ui/PopoverPaint.jsx`:

```jsx
<PickerFill library={useColorLibrary()} {...props} />
```

From `kol-branding/packages/kol-styleguide/src/ColorLab.jsx`:

```jsx
<PickerFill variant="hex" inline modes title="Base" color={c.colors[0]} label="Base" alpha={false}
        hexEnd={<Glyph ink="currentColor" icon={value.locked.includes(0) ? 'lock' : 'unlock'} label={value.locked.includes(0) ? 'Unlock base' : 'Lock base'} onClick={() => toggleLock(0)} />
```

From `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx`:

```jsx
<PickerFill variant="hex" color={vectorColor} onChange={onVectorColorChange} />
```
