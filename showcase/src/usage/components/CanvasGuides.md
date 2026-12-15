# CanvasGuides

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-branding
- **Drawn by:** Canvas, CanvasEditor, CanvasFrame, CanvasRuler, CanvasZoomContext, PanZoomViewport, which reach kol-foundry, kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-deck/src/SlideStage.jsx` |

## Import

```jsx
import { CanvasGuides } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-deck/src/SlideStage.jsx`:

```jsx
<CanvasGuides
        containerRef={wrapRef}
        virtualWidth={SLIDE_W}
        guides={doc.guides ?? EMPTY_GUIDES}
        setGuides={(next) => onChange({ ...doc, guides: typeof next === 'function' ? next(doc.guides ?? EMPTY_GUIDES) : next })}
        interactive
      />
```
