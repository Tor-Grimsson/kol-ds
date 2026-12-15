# ColorInputRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-fxr`
- **Real-world usages found:** 9 across 7 files in 2 apps
- **Weighted inbound:** 21★ across 7 edges — 7×3★
- **Used in:** kol-branding, kol-fxr
- **Drawn by:** DeckSections, KineticPanel, MotionWindow, PopoverEffect, PopoverStyles, PopoverTypeSettings, RailTweaks, TemplateWindow, WindowColorModes, WindowExport, WindowGenerator

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Pattern.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Sections.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowSettings.jsx` |

## Import

```jsx
import { ColorInputRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<ColorInputRow variant="joined" picker={PopoverSolid}
                label="Fill"
                value={shown(layer.color, palette) ?? layer.color}
                resolved={shown(layer.color, palette)}
                onChange={(v) =>
```

From `kol-branding/packages/kol-deck/src/SlideInspector.jsx`:

```jsx
<ColorInputRow hideLabel label="Colour" value={resolveColor(layer.color) ?? '#FFFFFF'} onChange={set('color')} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<ColorInputRow variant="joined" picker={PopoverSolid}
                label="Stroke"
                value={shown(layer.stroke, palette) ?? layer.stroke}
                resolved={shown(layer.stroke, palette)}
                onChange={(v) =>
```

From `kol-fxr/src/editor/shell/properties/Sections.jsx`:

```jsx
<ColorInputRow variant="joined" label={kind} value={hex ?? color} resolved={hex} hidden={hidden}
            onChange={onColor} onSwatch={() => setOpen((o) => !o)} lit={open}
            opacity={opacity} onOpacity={onOpacity} actions={actions} />
```

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<ColorInputRow variant="joined" picker={PopoverSolid} label={p.label} value={value} resolved={resolveColor(value, palette) ?? undefined} onChange={(v) => setProp(p.key, v)} />
```
