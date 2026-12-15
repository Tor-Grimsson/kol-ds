# RailNav

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/components/mirror/Workbench.jsx` |
| 3 | 1 | `kol-monitor/src/rack/Workbench.jsx` |

## Import

```jsx
import { RailNav } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-mirror/src/components/mirror/Workbench.jsx`:

```jsx
<RailNav items={VIEWS} value={current.id} onChange={(v) => onView?.(v)} />
```

From `kol-monitor/src/rack/Workbench.jsx`:

```jsx
<RailNav items={VIEWS} value={view} onChange={setView} iconComponent={Icon} />
```
