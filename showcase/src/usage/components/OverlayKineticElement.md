# OverlayKineticElement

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
| 3 | 1 | `kol-fxr/src/editor/compose/KineticElementOverlay.jsx` |

## Import

```jsx
import { OverlayKineticElement } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/compose/KineticElementOverlay.jsx`:

```jsx
<OverlayKineticElement
      box={{ x: layer.x, y: layer.y, w: layer.w, h: layer.h, rotation: layer.rotation }}
      frameRef={frameRef}
      moving={drag?.kind === 'move'}
      onSurfaceDown={onSurfaceDown}
      onCornerDown={onCornerDown}
    />
```
