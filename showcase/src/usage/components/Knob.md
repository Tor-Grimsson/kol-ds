# Knob

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** value
- **Real-world usages found:** 600 across 85 files in 3 apps
- **Weighted inbound:** 299★ across 85 edges — 44×4★ · 41×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 16 | `kol-fxr/src/monitor/modules/math/MagnetoModule.jsx` |
| 4 | 16 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |
| 4 | 12 | `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx` |
| 4 | 10 | `kol-fxr/src/monitor/modules/math/MathsModule.jsx` |
| 4 | 10 | `kol-monitor/src/modules/math/MathsModule.jsx` |
| 4 | 9 | `kol-fxr/src/monitor/modules/generators/SMX3Module.jsx` |
| 4 | 9 | `kol-monitor/src/modules/generators/SMX3Module.jsx` |
| 4 | 8 | `kol-fxr/src/monitor/modules/display/ConsoleModule.jsx` |
| 4 | 8 | `kol-fxr/src/monitor/modules/display/SlitEchoModule.jsx` |
| 4 | 8 | `kol-monitor/src/modules/display/ConsoleModule.jsx` |
| 4 | 8 | `kol-monitor/src/modules/display/SlitEchoModule.jsx` |
| 4 | 8 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| … | | _73 more_ |

## Import

```jsx
import { Knob } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/control/ClockModule.jsx`:

```jsx
<Knob value={bpm} onChange={onBpmChange} min={20} max={300} label="BPM" />
```

From `kol-fxr/src/monitor/modules/control/ComparatorModule.jsx`:

```jsx
<Knob value={threshold} onChange={onThresholdChange} label="thr" variant="row-right" />
```

From `kol-fxr/src/monitor/modules/control/EnvelopeModule.jsx`:

```jsx
<Knob value={attack} onChange={onAttackChange} label="A" />
```

From `kol-fxr/src/monitor/modules/control/EnvelopeModule.jsx`:

```jsx
<Knob value={decay} onChange={onDecayChange} label="D" />
```

From `kol-fxr/src/monitor/modules/control/EnvelopeModule.jsx`:

```jsx
<Knob value={sustain} onChange={onSustainChange} label="S" />
```
