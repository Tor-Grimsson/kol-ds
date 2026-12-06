# CanvasRuler

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 5 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-branding, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/shell/CanvasView.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/SlideStage.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/TypeScreen.jsx` |
| 3 | 1 | `kol-fxr/src/writer/Rich.jsx` |

## Import

```jsx
import { CanvasRuler } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-deck/src/SlideStage.jsx`:

```jsx
<CanvasRuler containerRef={wrapRef} virtualWidth={SLIDE_W} />
```

From `kol-fxr/src/editor/shell/CanvasView.jsx`:

```jsx
<CanvasRuler containerRef={containerRef} disabled={spaceHeld} view={view} />
```

From `kol-fxr/src/editor/shell/CanvasView.jsx`:

```jsx
<CanvasRuler containerRef={containerRef} virtualWidth={1920} />
```

From `kol-fxr/src/typelab/TypeScreen.jsx`:

```jsx
<CanvasRuler containerRef={box} virtualWidth={1000} view={font} />
```

From `kol-fxr/src/writer/Rich.jsx`:

```jsx
<CanvasRuler containerRef={box} virtualWidth={virtual} axes="h" />
```
