# PanZoomViewport

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-branding`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-branding
- **Drawn by:** Canvas, CanvasEditor, CanvasFrame, CanvasGuides, CanvasRuler, CanvasZoomContext, which reach kol-foundry, kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/stationery/App.jsx` |

## Import

```jsx
import { PanZoomViewport } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/stationery/App.jsx`:

```jsx
<PanZoomViewport
        showRulers={false}
        backdrop={grid ? <div className="absolute" style={{ inset: -40000, ...DOTS }} />
```
