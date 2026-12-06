# ModuleHeader

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** panel
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/modules/utility/ModuleFrame.jsx` |
| 3 | 1 | `kol-monitor/src/modules/utility/ModuleFrame.jsx` |

## Import

```jsx
import { ModuleHeader } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/utility/ModuleFrame.jsx`:

```jsx
<ModuleHeader label={label} enabled={enabled} onToggle={onToggle} powered={powered}
            editMode={editMode} onRemove={onRemove} bypass={bypass} onBypass={onBypass} />
```
