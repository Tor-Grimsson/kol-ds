# CanvasZoomContext

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-branding
- **Drawn by:** CanvasEditor, CanvasFrame, CanvasGuides, CanvasRuler, CanvasStudio, which reach kol-fxr, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/deck/SlideStage.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/stationery/DeskViewport.jsx` |

## Import

```jsx
import { CanvasZoomContext } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/deck/SlideStage.jsx`:

```jsx
<CanvasZoomContext.Provider value={scale}>
```

From `kol-branding/apps/brand/src/stationery/DeskViewport.jsx`:

```jsx
<CanvasZoomContext.Provider value={view.zoom}>
```
