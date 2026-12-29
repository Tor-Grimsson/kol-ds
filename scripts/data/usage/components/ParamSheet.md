# ParamSheet

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** value
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-monitor
- **Drawn by:** EnvelopeGenerator, EnvelopeModeToggle, KnobCv, which reach kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/modules/parametric/Fader.jsx` |
| 3 | 1 | `kol-monitor/src/modules/parametric/Knob.jsx` |

## Import

```jsx
import { ParamSheet } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/parametric/Fader.jsx`:

```jsx
<ParamSheet {...held} value={value} onChange={onChange} onClose={() => setHeld(null)} />
```
