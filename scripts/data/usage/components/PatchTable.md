# PatchTable

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** none
- **Tags:** `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-monitor
- **Drawn by:** RailRack, RailRackPresets, RailRackView, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/chassis/Rails.jsx` |
| 3 | 1 | `kol-monitor/src/pages/StagePage.jsx` |

## Import

```jsx
import { PatchTable } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-monitor/src/chassis/Rails.jsx`:

```jsx
<PatchTable rows={rack.rows} registry={modulesRef} patching={patching} defs={MODULE_DEFS} adding={adding} onAdding={(v) => onAdding?.(v)} />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<PatchTable rows={rack.rows} adding registry={modulesRef} patching={routing} defs={MODULE_DEFS} />
```
