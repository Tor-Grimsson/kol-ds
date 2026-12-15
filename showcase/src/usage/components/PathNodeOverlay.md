# PathNodeOverlay

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/compose/vector/PathNodeOverlay.jsx`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/compose/CanvasArea.jsx` |

## Import

```jsx
import { PathNodeOverlay } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/compose/CanvasArea.jsx`:

```jsx
<PathNodeOverlay
              layer={nodeEditLayer}
              viewW={CANVAS_VIRTUAL_W}
              viewH={viewH}
              toVirtual={clientToVirtual}
              updateLayer={updateLayer}
              beginTransaction={beginTransaction}
              commitTransaction={commitTransaction}
              addLayer={addLayer}
              select={select}
              onExit={() => setNodeEditId(null)}
              engine={VECTOR_ENGINE}
            />
```
