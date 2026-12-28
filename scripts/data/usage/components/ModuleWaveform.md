# ModuleWaveform

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** modules
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/modules/generators/LineGenModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/generators/WaveformModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/generators/LineGenModule.jsx` |

## Import

```jsx
import { ModuleWaveform } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/generators/LineGenModule.jsx`:

```jsx
<ModuleWaveform {...face} ports={['freq', 'dens', 'spd']} columns={3} jack={JackSocket} words={WORDS} shapes={SHAPE_ITEMS} />
```

From `kol-fxr/src/monitor/modules/generators/WaveformModule.jsx`:

```jsx
<ModuleWaveform {...face} jack={JackSocket} words={WORDS} shapes={SHAPE_ITEMS} />
```
