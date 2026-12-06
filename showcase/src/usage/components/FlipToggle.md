# FlipToggle

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** switches
- **Real-world usages found:** 37 across 21 files in 2 apps
- **Weighted inbound:** 66★ across 21 edges — 3×4★ · 18×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 7 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 4 | `kol-fxr/src/monitor/modules/math/MagnetoModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |
| 3 | 2 | `kol-fxr/src/monitor/modules/display/ScopeModule.jsx` |
| 3 | 2 | `kol-fxr/src/monitor/modules/generators/NoiseModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/display/ScopeModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/generators/NoiseModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/control/ClockModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/control/SequencerModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/display/MonitorModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/display/RecorderModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/display/SlitEchoModule.jsx` |
| … | | _9 more_ |

## Import

```jsx
import { FlipToggle } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/display/RecorderModule.jsx`:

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

From `kol-fxr/src/monitor/modules/control/SequencerModule.jsx`:

```jsx
<FlipToggle value={gates[globalIdx]} onChange={(v) => onGateChange(globalIdx, v)} positions={3} />
```

From `kol-fxr/src/monitor/modules/display/MonitorModule.jsx`:

```jsx
<FlipToggle value={overlay} onChange={onOverlayChange} labelA="ovr" labelB="spl" />
```

From `kol-fxr/src/monitor/modules/display/ScopeModule.jsx`:

```jsx
<FlipToggle value={overlay} onChange={onOverlayChange} labelA="spl" labelB="ovr" />
```
