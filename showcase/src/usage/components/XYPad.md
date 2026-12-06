# XYPad

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 3 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/labs/Parts.jsx` |
| 3 | 1 | `kol-fxr/src/editor/compose/inspectors/ParatypeTools.jsx` |

## Import

```jsx
import { XYPad } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/compose/inspectors/ParatypeTools.jsx`:

```jsx
<XYPad
        xValue={val(xKey, xDef)} yValue={val(yKey, yDef)}
        xMin={xDef.min ?? 0} xMax={xDef.max ?? 1}
        yMin={yDef.min ?? 0} yMax={yDef.max ?? 1}
        xLabel={xDef.label} yLabel={yDef.label}
        onChange={(x, y) => patch({ ...(!bound(xKey) && { [xKey]: snap(x, xDef) }), ...(!bound(yKey) && { [yKey]: snap(y, yDef) }) })}
      />
```

From `kol-fxr/src/editor/labs/Parts.jsx`:

```jsx
<XYPad
        variant="kolbox"
        xValue={val(xKey, xDef)} yValue={val(yKey, yDef)}
        xMin={xDef.min ?? 0} xMax={xDef.max ?? 1} yMin={yDef.min ?? 0} yMax={yDef.max ?? 1}
        xLabel={xDef.label} yLabel={yDef.label}
        onChange={(x, y) => patch({ ...(!bound(xKey) && { [xKey]: snap(x, xDef) }), ...(!bound(yKey) && { [yKey]: snap(y, yDef) }) })}
      />
```

From `kol-fxr/src/editor/labs/Parts.jsx`:

```jsx
<XYPad variant="kolbox" className="w-full min-w-0" xValue={sw.cx ?? 0.5} yValue={sw.cy ?? 0.5} xMin={0} xMax={1} yMin={1} yMax={0}
                  onChange={(x, y) => patchAt(i, { cx: Math.round(x * 100) / 100, cy: Math.round(y * 100) / 100 })} />
```
