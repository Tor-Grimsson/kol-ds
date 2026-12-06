# ColorInputRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 22 across 17 files in 2 apps
- **Weighted inbound:** 51★ across 17 edges — 17×3★
- **Used in:** kol-branding, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/labs/Kinetic.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/export/WindowExport.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/windows/WindowColorModes.jsx` |
| 3 | 2 | `kol-fxr/src/editor/ui/RailTweaks.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 3 | 1 | `kol-fxr/src/deck/DeckSections.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/generate/GeneratorWindow.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/generate/MotionWindow.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Pattern.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Sections.jsx` |
| … | | _5 more_ |

## Import

```jsx
import { ColorInputRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/deck/DeckSections.jsx`:

```jsx
<ColorInputRow variant="kolbox" picker={PopoverSolid} clearable={clearable} label={label} value={hex(value)} resolved={hex(value)} opacity={null}
        onChange={(v) => onChange(v ? `#${String(v).replace('#', '').slice(0, 6).toUpperCase()}` : undefined)} />
```

From `kol-branding/packages/kol-deck/src/SlideInspector.jsx`:

```jsx
<ColorInputRow hideLabel label="Colour" value={resolveColor(layer.color) ?? '#FFFFFF'} onChange={set('color')} />
```

From `kol-fxr/src/editor/labs/Kinetic.jsx`:

```jsx
<ColorInputRow variant="kolbox" picker={PopoverSolid} label="Text color" value={insts[0]?.fill} resolved={resolveColor(insts[0]?.fill, palette) ?? undefined}
                onChange={(v) => writeComp({ ...comp, instances: insts.map((x) => ({ ...x, fill: resolveColor(v, palette) ?? v })) })} />
```

From `kol-fxr/src/editor/shell/properties/Sections.jsx`:

```jsx
<ColorInputRow variant="kolbox" label={kind} value={hex ?? color} resolved={hex} hidden={hidden}
            onChange={onColor} onSwatch={() => setOpen((o) => !o)} lit={open}
            opacity={opacity} onOpacity={onOpacity} actions={actions} />
```

From `kol-fxr/src/editor/shell/properties/Styles.jsx`:

```jsx
<ColorInputRow variant="kolbox" picker={PopoverSolid} label="Style color"
          value={shown(style.color, palette) ?? style.color} resolved={shown(style.color, palette)}
          onChange={(c) => updateStyle(style.id, { color: c })}
          opacity={(style.opacity ?? 1) * 100} onOpacity={(n) => updateStyle(style.id, { opacity: n / 100 })} />
```
