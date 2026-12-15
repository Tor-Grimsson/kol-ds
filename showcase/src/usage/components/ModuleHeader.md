# ModuleHeader

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** panel
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-monitor
- **Drawn by:** ModuleFrame, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/modules/utility/ModuleFrame.jsx` |

## Import

```jsx
import { ModuleHeader } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/utility/ModuleFrame.jsx`:

```jsx
<ModuleHeader label={label} enabled={enabled} onToggle={onToggle} powered={powered}
            editMode={editMode} onRemove={onRemove} bypass={bypass} onBypass={onBypass} />
```
