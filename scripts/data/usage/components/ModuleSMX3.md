# ModuleSMX3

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
| 3 | 1 | `kol-fxr/src/monitor/modules/generators/SMX3Module.jsx` |
| 3 | 1 | `kol-monitor/src/modules/generators/SMX3Module.jsx` |

## Import

```jsx
import { ModuleSMX3 } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/generators/SMX3Module.jsx`:

```jsx
<ModuleSMX3 {...face} jack={JackSocket} words={WORDS} />
```
