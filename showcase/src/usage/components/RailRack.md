# RailRack

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/rack/VideoModulo.jsx` |

## Import

```jsx
import { RailRack } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/monitor/rack/VideoModulo.jsx`:

```jsx
<RailRack
          rack={rack}
          routing={routing}
          current={current}
          onPick={setCurrent}
          zoom={zoom}
          onZoomChange={(z) => zoomSetterRef.current?.(z)}
          cableVisibility={cableVisibility}
          onCableVisibility={setCableVisibility}
          cableLocked={cableLocked}
          onCableLocked={setCableLocked}
          adding={adding}
          onAdding={setAdding}
        />
```
