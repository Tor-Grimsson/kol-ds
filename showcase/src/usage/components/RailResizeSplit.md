# RailResizeSplit

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr
- **Drawn by:** EditBar, FontBar, LeftRail, RailPill, which reach kol-atlas

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/typelab/RailSections.jsx` |

## Import

```jsx
import { RailResizeSplit } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/typelab/RailSections.jsx`:

```jsx
<RailResizeSplit token="kol-type-layers">
      {layerOps && <LayersPanel ch={letterCh} ops={layerOps} onAdd={() => lab.update((p) => addLayer(p, letterCh))} />
```
