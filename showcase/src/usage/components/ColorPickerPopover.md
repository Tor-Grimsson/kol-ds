# ColorPickerPopover

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 12 across 7 files in 4 apps
- **Weighted inbound:** 21★ across 7 edges — 7×3★
- **Used in:** kol-atlas, kol-branding, kol-fxr, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-atlas/apps/workspace/src/components/graphics/ColorLab.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 3 | 2 | `kol-fxr/src/editor/color/PaletteBody.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 3 | 1 | `kol-fxr/src/editor/compose/inspectors/ColorField.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/VariantControls.jsx` |

## Import

```jsx
import { ColorPickerPopover } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/ColorLab.jsx`:

```jsx
<ColorPickerPopover color={s.hex} label="Edit color" title="Edit color" modes placement="top-start" alpha={false}
            className="kol-lab-hex"
            trigger={<span className="kol-mono-12 px-2 py-1">{s.hex}</span>}
            onChange={(hex) => isHex(hex.slice(0, 7)) && onEdit(hex.slice(0, 7).toUpperCase())} />
```

From `kol-mirror/src/components/mirror/VariantControls.jsx`:

```jsx
<ColorPickerPopover
                color={params[ctrl.key] ?? ctrl.default}
                onChange={(c) => onParamChange(ctrl.key, c)}
                defaultValue={ctrl.default}
              />
```

From `kol-atlas/apps/workspace/src/components/graphics/ColorLab.jsx`:

```jsx
<ColorPickerPopover size="sm" className={PICKER} color={c.base} onChange={(hex) => /^#[0-9a-f]{6}/i.test(hex) && set({ base: hex.slice(0, 7).toUpperCase() })} label="Base colour" />
```

From `kol-fxr/src/editor/color/PaletteBody.jsx`:

```jsx
<ColorPickerPopover color={base.toUpperCase()} onChange={changeBase} size="sm" label="Base" />
```

From `kol-branding/packages/kol-styleguide/src/ColorLab.jsx`:

```jsx
<ColorPickerPopover inline modes title="Base" color={c.colors[0]} label="Base" alpha={false}
        hexEnd={<Glyph ink="currentColor" icon={value.locked.includes(0) ? 'lock' : 'unlock'} label={value.locked.includes(0) ? 'Unlock base' : 'Lock base'} onClick={() => toggleLock(0)} />
```
