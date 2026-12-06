# FieldPair

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 48 across 14 files in 1 apps
- **Weighted inbound:** 48★ across 14 edges — 6×4★ · 8×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 10 | `kol-fxr/src/editor/shell/properties/Sections.jsx` |
| 4 | 8 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 4 | 6 | `kol-fxr/src/editor/shell/properties/AutoLayout.jsx` |
| 4 | 5 | `kol-fxr/src/editor/shell/properties/Pattern.jsx` |
| 4 | 5 | `kol-fxr/src/editor/shell/properties/Typography.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/properties/Styles.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Export.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Shape.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Vector.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Parts.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/AlignmentGrid.jsx` |
| … | | _2 more_ |

## Import

```jsx
import { FieldPair } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<FieldPair variant="kolbox"
          key={k}
          first={<Dropdown variant="kolbox" className="min-w-0 flex-1" value={layer[k].source} options={SOURCES} onChange={(v) => (v === 'off' ? unbind(k) : bind(k, v))} />
```

From `kol-fxr/src/editor/labs/Parts.jsx`:

```jsx
<FieldPair variant="kolbox"
        first={<LabeledControl variant="kolbox" label="X axis"><Dropdown variant="kolbox" className="min-w-0 flex-1" options={options} value={xKey} onChange={(v) => patch({ _xyX: v })} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<FieldPair variant="kolbox" span trailing={(onEye || onRemove) && (
        <>
          <Act icon={on ? 'eye-on' : 'eye-off'} label={on ? 'Hide effect' : 'Show effect'} onClick={onEye} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<FieldPair variant="kolbox"
          first={<Field lead="X" aria-label="X position" {...num((l) => l.x)} onCommit={(n) => writeAll({ x: Math.round(n) })} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<FieldPair variant="kolbox"
          first={<Field icon="rotate-left" aria-label="Rotation" {...num((l) => l.rotation)} onCommit={(n) => writeAll({ rotation: ((Math.round(n) % 360) + 360) % 360 })} />
```
