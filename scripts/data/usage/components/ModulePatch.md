# ModulePatch

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** modules
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/modules/utility/PatchModule.jsx` |

## Import

```jsx
import { ModulePatch } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/utility/PatchModule.jsx`:

```jsx
<ModulePatch tab={tab} onTabChange={onTabChange} value={current} options={options} onValueChange={onCurrentChange}
        count={`${cableCount} cables`} words={WORDS} onLoad={onLoad} onSave={onSave} onClear={onClear} onExport={onExport} onImport={onImport} />
```
