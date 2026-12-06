# BezierPathEditor

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/compose/inspectors/BezierPathEditor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx` |
| 3 | 1 | `kol-fxr/src/editor/compose/inspectors/ProfileEditor.jsx` |

## Import

```jsx
import { BezierPathEditor } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx`:

```jsx
<BezierPathEditor
        value={points.map(([x, y]) => ({ x, y }))}
        onChange={(pts) => onPoints(pts.map((p) => [Number(p.x.toFixed(3)), Number(p.y.toFixed(3))]))}
        aspect={ratio} size={cs} minPoints={2} ariaLabel="Custom path points"
      />
```

From `kol-fxr/src/editor/compose/inspectors/BezierPathEditor.jsx`:

```jsx
<BezierPathEditor value={pts} onChange={setPts} aspect={2} closed={false} size="sm" />
```

From `kol-fxr/src/editor/compose/inspectors/ProfileEditor.jsx`:

```jsx
<BezierPathEditor value={toKol(nodes)} onChange={change} aspect={2} size={cs} minPoints={3} ariaLabel="Profile curve" />
```
