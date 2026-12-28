# FieldPair

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 35 across 13 files in 1 apps
- **Weighted inbound:** 43★ across 13 edges: 4×4★ · 9×3★
- **Used in:** kol-fxr
- **Drawn by:** AlignmentGrid, ColorInputRow, EndPointSelect, PopoverStyles, RailAct, RailAlignment, RailAppearance, RailDim, RailEffectRow, RailHeadSplit, RailHeaderActions, RailLayout and 6 more, which reach kol-branding, kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 7 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 4 | 6 | `kol-fxr/src/editor/shell/properties/AutoLayout.jsx` |
| 4 | 5 | `kol-fxr/src/editor/shell/properties/Pattern.jsx` |
| 4 | 5 | `kol-fxr/src/editor/shell/properties/Typography.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Export.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Shape.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Vector.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Parts.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Styles.jsx` |
| … | | _1 more_ |

## Import

```jsx
import { FieldPair } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<FieldPair size="xs"
          key={k}
          first={<MenuDropdown fused={false} className="min-w-0 flex-1" value={layer[k].source} options={SOURCES} onChange={(v) => (v === 'off' ? unbind(k) : bind(k, v))} />
```

From `kol-fxr/src/editor/labs/Parts.jsx`:

```jsx
<FieldPair size="xs"
        first={<LabeledControl label="X axis"><RailDropdown name="X axis" className="min-w-0 flex-1" options={options} value={xKey} onChange={(v) => patch({ _xyX: v })} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<FieldPair size="xs"
          first={<Field lead="X" aria-label="X position" {...num((l) => l.x)} onCommit={(n) => writeAll({ x: Math.round(n) })} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<FieldPair size="xs"
          first={<Field icon="rotate-left" aria-label="Rotation" {...num((l) => l.rotation)} onCommit={(n) => writeAll({ rotation: ((Math.round(n) % 360) + 360) % 360 })} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<FieldPair size="xs"
          first={<Field lead="W" aria-label="Width" {...num((l) => l.w)} onCommit={(n) => writeAll({ w: Math.max(8, Math.round(n)) })} />
```
