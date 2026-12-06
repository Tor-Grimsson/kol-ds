# SliderStops

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/ui/PopoverPaint.jsx` |

## Import

```jsx
import { SliderStops } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/ui/PopoverPaint.jsx`:

```jsx
<SliderStops stops={stops} background={stopsCss(stops)} selected={i} onSelect={onSel}
        onChange={onMove} onCommit={onCommit} onAdd={onAdd} onRemove={onRemove} />
```
