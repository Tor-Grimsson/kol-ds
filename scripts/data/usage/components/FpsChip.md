# FpsChip

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/rack/RackViewport.jsx` |
| 3 | 1 | `kol-monitor/src/field/FieldViewport.jsx` |
| 3 | 1 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-monitor/src/rack/RackViewport.jsx` |

## Import

```jsx
import { FpsChip } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/monitor/rack/RackViewport.jsx`:

```jsx
<FpsChip show={showFps} />
```
