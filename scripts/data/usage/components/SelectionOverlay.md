# SelectionOverlay

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-fxr`
- **Origin:** `kol-monorepo/apps/brand/src/editor/compose/SelectionOverlay.jsx#L1-L84`
- **Real-world usages found:** 8 across 4 files in 2 apps
- **Weighted inbound:** 13★ across 4 edges: 1×4★ · 3×3★
- **Used in:** kol-branding, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-fxr/src/editor/compose/CanvasArea.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/deck/SlideStage.jsx` |
| 3 | 1 | `kol-fxr/src/deck/DeckStage.jsx` |
| 3 | 1 | `kol-fxr/src/editor/compose/FrameChrome.jsx` |

## Import

```jsx
import { SelectionOverlay } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/deck/SlideStage.jsx`:

```jsx
<SelectionOverlay
                  box={{ x: selected.x, y: selected.y, w: selected.w, h: selected.h, rotation: selected.rotate ?? 0 }}
                  accentColor="var(--kol-color-white)"
                />
```

From `kol-fxr/src/deck/DeckStage.jsx`:

```jsx
<SelectionOverlay key={l.id} variant="corners" scale={z} showHandles={picked.length === 1} showLabel={picked.length === 1}
              box={{ x: l.x, y: l.y, w: l.w, h: l.h, rotation: l.rotate ?? 0 }} />
```

From `kol-fxr/src/editor/compose/CanvasArea.jsx`:

```jsx
<SelectionOverlay
                key={l.id}
                box={l}
                showHandles={!isMultiSel}
                showRotate={!isMultiSel}
                showLabel={!isMultiSel}
              />
```

From `kol-fxr/src/editor/compose/CanvasArea.jsx`:

```jsx
<SelectionOverlay variant="corners" box={l} scale={screenScale} showHandles={false} showRotate={false} showLabel={false} />
```

From `kol-fxr/src/editor/compose/CanvasArea.jsx`:

```jsx
<SelectionOverlay variant="corners" box={groupBox} scale={screenScale} showRotate={false} showHandles={sameHome} />
```
