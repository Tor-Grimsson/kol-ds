# RackSlot

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** frames
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/rack/RackView.jsx` |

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
      data-module-id={mod.id}
      /* right-click: the module menu (plan 16 W2) — in and out of edit mode */
      onContextMenu={(e) => onOpenMenu(e, { mod })}
      onMouseEnter={() => { if (editMode) requestActivate(mod.id) }}
      onMouseLeave={() => { if (editMode) cancelActivate(mod.id) }}
    >
      <ModuleEditContext.Provider value={editCtx}>
        <ModuleInitContext.Provider value={mod.state}>
          <Comp id={mod.id} init={mod.state} />
```
