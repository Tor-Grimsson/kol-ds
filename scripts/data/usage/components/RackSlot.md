# RackSlot

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** frames
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/rack/RackView.jsx` |
| 3 | 1 | `kol-monitor/src/components/PatchPreview.jsx` |
| 3 | 1 | `kol-monitor/src/rack/RackView.jsx` |

## Import

```jsx
import { RackSlot } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/rack/RackView.jsx`:

```jsx
<RackSlot
      hp={mod.hp}
      u={u}
      overflow={!!arrows}
      /* each module is its own layer: a light or a slider that moves used to repaint the whole case, its 1040 rail holes
         with it (12 frames a second, 57 with this; plan 105 4.2). Not while the move keys hang over the neighbours */
```

From `kol-monitor/src/components/PatchPreview.jsx`:

```jsx
<RackSlot hp={def.hp} u={def.u || 3}>
      <ModuleInitContext.Provider value={{ enabled: true }}>
        <Comp id={`preview-${mod.id}`} init={{ enabled: true }} />
```
