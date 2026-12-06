# Toggle

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** switches
- **Real-world usages found:** 119 across 41 files in 2 apps
- **Weighted inbound:** 144★ across 41 edges — 21×4★ · 20×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 8 | `kol-fxr/src/monitor/modules/math/MagnetoModule.jsx` |
| 4 | 8 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |
| 4 | 6 | `kol-fxr/src/monitor/modules/generators/RGBOscillatorModule.jsx` |
| 4 | 6 | `kol-fxr/src/monitor/modules/generators/RadialGenModule.jsx` |
| 4 | 6 | `kol-monitor/src/modules/generators/RGBOscillatorModule.jsx` |
| 4 | 6 | `kol-monitor/src/modules/generators/RadialGenModule.jsx` |
| 4 | 4 | `kol-fxr/src/monitor/modules/display/ConsoleModule.jsx` |
| 4 | 4 | `kol-fxr/src/monitor/modules/generators/GenHifiModule.jsx` |
| 4 | 4 | `kol-fxr/src/monitor/modules/generators/LifeModule.jsx` |
| 4 | 4 | `kol-fxr/src/monitor/modules/math/KaleidoscopeModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/display/ConsoleModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/generators/GenHifiModule.jsx` |
| … | | _29 more_ |

## Import

```jsx
import { Toggle } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/editor/shell/layers/LayersList.jsx`:

```jsx
<Toggle icon={hidden ? 'eye-off' : 'eye-on'} label={hidden ? 'Show' : 'Hide'} on={false} pinned={hidden} onClick={() => toggleLayer(layer.id)} />
```

From `kol-monitor/src/modules/control/EnvelopeModule.jsx`:

```jsx
<Toggle value={cycle} onChange={onCycleChange} label="cyc" padding={0} />
```

From `kol-fxr/src/editor/shell/layers/LayersList.jsx`:

```jsx
<Toggle icon={layer.locked ? 'lock' : 'unlock'} label={layer.locked ? 'Unlock' : 'Lock'} on={!!layer.locked} pinned={!!layer.locked} onClick={() => toggleLayerLock(layer.id)} />
```

From `kol-fxr/src/monitor/modules/control/JoystickModule.jsx`:

```jsx
<Toggle value={snap} onChange={onSnapChange} label="snap" size="sm" horizontal />
```

From `kol-fxr/src/monitor/modules/control/PenModule.jsx`:

```jsx
<Toggle value={fill} onChange={onFillChange} label="FILL" size="sm" />
```
