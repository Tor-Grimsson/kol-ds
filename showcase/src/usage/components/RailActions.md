# RailActions

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-monitor/src/overlays/PatchTableOverlay.jsx` |

## Import

```jsx
import { RailActions } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<RailActions className="mt-2">
            <Button size="sm" disabled={!canAdd} onClick={add}>Add cable</Button>
          </RailActions>
```

From `kol-monitor/src/overlays/PatchTableOverlay.jsx`:

```jsx
<RailActions>
            <Button size="sm" disabled={!canAdd} onClick={() => addConnection(pick.from, pick.fromPort, pick.to, pick.toPort)}>Add cable</Button>
          </RailActions>
```
