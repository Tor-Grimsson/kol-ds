# ModuleQuantizer

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** modules
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/modules/math/QuantizerModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/math/ScaleOffsetModule.jsx` |

## Import

```jsx
import { ModuleQuantizer } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/math/ScaleOffsetModule.jsx`:

```jsx
<ModuleQuantizer {...face} {...KIT} knobs={[
        { value: scale, onChange: onScaleChange, min: 0, max: 200, label: 'scl', variant: 'row-right' },
        { value: offset, onChange: onOffsetChange, label: 'ofs', variant: 'row-right', bipolar: true },
      ]} />
```

From `kol-monitor/src/modules/math/QuantizerModule.jsx`:

```jsx
<ModuleQuantizer {...face} {...KIT} />
```
