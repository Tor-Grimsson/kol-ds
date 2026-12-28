# Stroke

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/ui/PopoverStroke.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/StrokePanel.jsx` |

## Import

```jsx
import { Stroke } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/typelab/StrokePanel.jsx`:

```jsx
<Stroke variant="nib"
      size={strokeSize(contours, edSel, nib)} onSize={(which, v) =>
```

From `kol-fxr/src/editor/ui/PopoverStroke.jsx`:

```jsx
<Stroke variant="settings" brushes={BRUSH_LIST} {...props} />
```
