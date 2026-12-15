# CanvasFrame

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 5★ across 1 edges — 1×5★
- **Used in:** kol-mirror
- **Drawn by:** Canvas, CanvasEditor, CanvasGuides, CanvasRuler, CanvasZoomContext, PanZoomViewport, which reach kol-branding, kol-foundry, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-mirror/src/components/mirror/MirrorViewport.jsx` |

## Import

```jsx
import { CanvasFrame } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-mirror/src/components/mirror/MirrorViewport.jsx`:

```jsx
<CanvasFrame ratio={state.hallCanvasRatio} customWidth={state.hallCustomWidth} customHeight={state.hallCustomHeight} hallLabel="Displacement">
          <DisplacementViewport state={state} />
```

From `kol-mirror/src/components/mirror/MirrorViewport.jsx`:

```jsx
<CanvasFrame ratio={state.hallCanvasRatio} customWidth={state.hallCustomWidth} customHeight={state.hallCustomHeight} hallLabel="Copies">
          <CopiesViewport state={state} />
```

From `kol-mirror/src/components/mirror/MirrorViewport.jsx`:

```jsx
<CanvasFrame ratio={state.hallCanvasRatio} customWidth={state.hallCustomWidth} customHeight={state.hallCustomHeight} hallLabel="Movement">
          <MovementViewport state={state} />
```
