# RailRack

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/rack/VideoModulo.jsx` |
| 3 | 1 | `kol-monitor/src/field/FieldPage.jsx` |
| 3 | 1 | `kol-monitor/src/rack/VideoModulo.jsx` |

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

From `kol-monitor/src/field/FieldPage.jsx`:

```jsx
<RailRack fieldName={current || 'init'}
          rack={rack}
          routing={routing}
          current={current}
          onPick={setCurrent}
          adding={adding}
          onAdding={setAdding}
        />
```

From `kol-monitor/src/rack/VideoModulo.jsx`:

```jsx
<RailRack
          rack={rack}
          routing={routing}
          current={current}
          onPick={setCurrent}
          adding={adding}
          onAdding={setAdding}
        />
```
