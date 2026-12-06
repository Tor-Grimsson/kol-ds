# CanvasGuides

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-branding, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-deck/src/SlideStage.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/CanvasView.jsx` |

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

From `kol-fxr/src/editor/shell/CanvasView.jsx`:

```jsx
<CanvasGuides
            view={view}
            containerRef={containerRef}
            guides={guides}
            setGuides={setGuides}
            interactive={guidesInteractive && !spaceHeld}
          />
```
