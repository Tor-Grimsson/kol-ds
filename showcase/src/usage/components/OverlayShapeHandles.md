# OverlayShapeHandles

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/compose/ShapeHandles.jsx` |

## Import

```jsx
import { OverlayShapeHandles } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/compose/ShapeHandles.jsx`:

```jsx
<OverlayShapeHandles
      dots={dots.map((d) => ({ id: d.id, ...toStage(d.at), tag: d.tag, tagged: drag?.id === d.id || (d.id === 'arc' && hover === d.id) }))}
      scale={scale}
      onDotDown={(id, e) => onDown(id)(e)}
      onHover={setHover}
    />
```
