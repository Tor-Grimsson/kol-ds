# ModulePerf

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** modules
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/modules/utility/PerfModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/utility/PerfModule.jsx` |

## Import

```jsx
import { ModulePerf } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/utility/PerfModule.jsx`:

```jsx
<ModulePerf barRef={barRef} msRef={msRef} fpsRef={fpsRef} modRef={modRef} ms="0.0ms" fps="60fps" mods="0mod" />
```
