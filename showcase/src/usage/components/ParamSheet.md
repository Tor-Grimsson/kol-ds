# ParamSheet

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** value
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-fxr, kol-monitor
- **Drawn by:** EnvelopeGenerator, EnvelopeModeToggle, KnobCv, SliderCv, which reach kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/modules/parametric/Fader.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/parametric/Knob.jsx` |
| 3 | 1 | `kol-monitor/src/modules/parametric/Fader.jsx` |
| 3 | 1 | `kol-monitor/src/modules/parametric/Knob.jsx` |

## Import

```jsx
import { ParamSheet } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/parametric/Fader.jsx`:

```jsx
<ParamSheet {...held} value={value} onChange={onChange} onClose={() => setHeld(null)} />
```
