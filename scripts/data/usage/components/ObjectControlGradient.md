# ObjectControlGradient

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/compose/CanvasGradient.jsx` |

## Import

```jsx
import { ObjectControlGradient } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/compose/CanvasGradient.jsx`:

```jsx
<ObjectControlGradient kind={g.kind} stops={g.stops}
        points={{ start: s, end: e, side: d }}
        onPoints={(p) =>
```
