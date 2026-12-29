# ModulePerf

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
| 3 | 1 | `kol-monitor/src/modules/utility/PerfModule.jsx` |

## Import

```jsx
import { ModulePerf } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/utility/PerfModule.jsx`:

```jsx
<ModulePerf barRef={barRef} msRef={msRef} fpsRef={fpsRef} modRef={modRef} ms="0.0ms" fps="60fps" mods="0mod" />
```
