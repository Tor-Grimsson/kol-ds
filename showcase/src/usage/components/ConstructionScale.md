# ConstructionScale

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr
- **Drawn by:** ConstructionAnchor, ConstructionDimension, ConstructionForm, ConstructionFrameLine, ConstructionGuide, ConstructionUnitBlock

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/pages/DevConstruction.jsx` |
| 3 | 1 | `kol-fxr/src/tune/Board.jsx` |

## Import

```jsx
import { ConstructionScale } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/pages/DevConstruction.jsx`:

```jsx
<ConstructionScale value={zoom}>
          <svg data-construction-sheet width={W * zoom} height={H * zoom} viewBox={`0 0 ${W} ${H}`} className="block bg-(--kol-construction-ground)">
            {BLOCKS.map(([x, y]) => <UnitBlock key={x + ',' + y} x={x} y={y} w={60} h={60} n={24} />
```

From `kol-fxr/src/tune/Board.jsx`:

```jsx
<ConstructionScale value={k}>
        <g transform={`translate(${W / 2} ${H / 2})`}>
          {ref && <image data-mark="reference" href={s.reference.src} x={ref.x} y={ref.y} width={ref.w} height={ref.h} opacity={0.28} />
```
