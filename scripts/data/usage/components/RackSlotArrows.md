# RackSlotArrows

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** frames
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/rack/RackView.jsx` |
| 3 | 1 | `kol-monitor/src/rack/RackView.jsx` |

## Import

```jsx
import { RackSlotArrows } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/rack/RackView.jsx`:

```jsx
<RackSlotArrows {...arrows} labels={ARROW_LABELS} />
```
