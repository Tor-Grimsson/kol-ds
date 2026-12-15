# FlipToggle

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** switches
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 22 across 11 files in 1 apps
- **Weighted inbound:** 35★ across 11 edges — 2×4★ · 9×3★
- **Used in:** kol-monitor
- **Drawn by:** ModuleAttenuator, ModuleClock, ModuleMagneto, ModuleMonitor, ModuleNoise, ModuleQuadVCA, ModuleRecorder, ModuleScope, ModuleSequencer, ModuleSlitEcho, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 7 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 4 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/display/ScopeModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/generators/NoiseModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/control/ClockModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/control/SequencerModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/display/MonitorModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/display/RecorderModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/display/SlitEchoModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/math/AttenuatorModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/math/QuadVCAModule.jsx` |

## Import

```jsx
import { FlipToggle } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/display/RecorderModule.jsx`:

```jsx
<FlipToggle
              value={mode === 'offline'}
              onChange={(v) => setMode(v ? 'offline' : 'rt')}
              labelA="live"
              labelB="rndr"
              variant="horizontal"
            />
```

From `kol-monitor/src/modules/control/ClockModule.jsx`:

```jsx
<FlipToggle value={running} onChange={onRunningChange} labelA="run" labelB="stop" />
```

From `kol-monitor/src/modules/control/SequencerModule.jsx`:

```jsx
<FlipToggle value={gates[globalIdx]} onChange={(v) => onGateChange(globalIdx, v)} positions={3} />
```

From `kol-monitor/src/modules/display/MonitorModule.jsx`:

```jsx
<FlipToggle value={overlay} onChange={onOverlayChange} labelA="ovr" labelB="spl" />
```

From `kol-monitor/src/modules/display/ScopeModule.jsx`:

```jsx
<FlipToggle value={overlay} onChange={onOverlayChange} labelA="spl" labelB="ovr" />
```
