# ModuleJacks

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** frames
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-monitor
- **Drawn by:** ModuleReverb, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-monitor/src/raster/faces/RasterFaceBefore.jsx` |

## Import

```jsx
import { ModuleJacks } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/raster/faces/RasterFaceBefore.jsx`:

```jsx
<ModuleJacks>{outs.map(jack('out'))}</ModuleJacks>
```

From `kol-monitor/src/raster/faces/RasterFaceBefore.jsx`:

```jsx
<ModuleJacks>{ins.map(jack('in'))}</ModuleJacks>
```
