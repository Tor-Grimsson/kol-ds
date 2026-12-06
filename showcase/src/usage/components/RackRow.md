# RackRow

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** frames
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/components/PatchPreview.jsx` |

## Import

```jsx
import { RackRow } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/components/PatchPreview.jsx`:

```jsx
<RackRow key={row.id} height={row.height}>
                      <div style={{ display: 'flex', width: '100%', height: '100%', gap: 2, alignItems: 'flex-start' }}>
                        {sorted.map(mod => (
                          <PreviewSlot key={mod.id} mod={mod} />
```
