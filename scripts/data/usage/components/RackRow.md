# RackRow

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** frames
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/components/PatchPreview.jsx` |
| 3 | 1 | `kol-monitor/src/rack/RackView.jsx` |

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

From `kol-monitor/src/rack/RackView.jsx`:

```jsx
<RackRow height={row.height}>
```
