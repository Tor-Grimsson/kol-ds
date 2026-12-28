# RailLayout

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/typelab/TransformationsPanel.jsx` |

## Import

```jsx
import { RailLayout } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/typelab/TransformationsPanel.jsx`:

```jsx
<RailLayout w={w} h={h} locked={locked} onLock={() => setLocked((l) => !l)}
        onW={(n) => size(n, locked && w ? (h * n) / w : h)} onH={(n) => size(locked && h ? (w * n) / h : w, n)} />
```
