# ModuleDither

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
| 3 | 1 | `kol-monitor/src/modules/generators/DitherModule.jsx` |

## Import

```jsx
import { ModuleDither } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/generators/DitherModule.jsx`:

```jsx
<ModuleDither {...face} jack={JackSocket} words={WORDS} engineModes={ENGINE_MODES} filterModes={FILTER_MODES} shapes={SHAPE_ITEMS} asciiItems={ASCII_ITEMS} />
```
