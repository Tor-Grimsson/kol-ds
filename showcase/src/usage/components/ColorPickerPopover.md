# ColorPickerPopover

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-mirror`
- **Origin:** `kol-monitor/src/components/atoms/ColorPicker.jsx#L28-L154`
- **Real-world usages found:** 9 across 5 files in 3 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-atlas, kol-branding, kol-mirror
- **Drawn by:** DeckSections, PaletteBody, Rich, TemplateWindow, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-atlas/apps/workspace/src/components/graphics/ColorLab.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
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

From `kol-branding/packages/kol-styleguide/src/ColorLab.jsx`:

```jsx
<ColorPickerPopover inline modes title="Base" color={c.colors[0]} label="Base" alpha={false}
        hexEnd={<Glyph ink="currentColor" icon={value.locked.includes(0) ? 'lock' : 'unlock'} label={value.locked.includes(0) ? 'Unlock base' : 'Lock base'} onClick={() => toggleLock(0)} />
```

From `kol-atlas/apps/workspace/src/components/graphics/ColorLab.jsx`:

```jsx
<ColorPickerPopover size="sm" className={PICKER} color={rb} onChange={(hex) => /^#[0-9a-f]{6}/i.test(hex) && set({ [key]: hex.slice(0, 7).toUpperCase() })} label={`${row} base`} />
```
