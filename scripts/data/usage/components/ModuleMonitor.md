# ModuleMonitor

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** modules
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/modules/display/MonitorModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/display/ScopeModule.jsx` |

## Import

```jsx
import { ModuleMonitor } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/display/ScopeModule.jsx`:

```jsx
<ModuleMonitor variant="scope" jack={JackSocket} {...face} />
```

From `kol-fxr/src/monitor/modules/display/MonitorModule.jsx`:

```jsx
<ModuleMonitor jack={JackSocket} {...face} />
```
