# Toggle

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** switches
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 62 across 22 files in 2 apps
- **Weighted inbound:** 77★ across 22 edges — 11×4★ · 11×3★
- **Used in:** kol-monitor, kol-website
- **Drawn by:** EnvelopeGenerator, EnvelopeModeToggle, LayerRow, ModuleConsole, ModuleDither, ModuleEnvelope, ModuleGenHifi, ModuleGenLofi, ModuleHeader, ModuleJoystick, ModuleKaleidoscope, ModuleLife and 10 more, which reach kol-branding, kol-fxr, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 8 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |
| 4 | 6 | `kol-monitor/src/modules/generators/RGBOscillatorModule.jsx` |
| 4 | 6 | `kol-monitor/src/modules/generators/RadialGenModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/display/ConsoleModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/generators/GenHifiModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/generators/LifeModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/math/KaleidoscopeModule.jsx` |
| 4 | 4 | `kol-monitor/src/stage/StageBezel.jsx` |
| 4 | 3 | `kol-monitor/src/modules/generators/DitherModule.jsx` |
| 4 | 3 | `kol-monitor/src/modules/generators/ModulatorGenModule.jsx` |
| 4 | 3 | `kol-monitor/src/modules/generators/WireframeModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/math/MathsModule.jsx` |
| … | | _10 more_ |

## Import

```jsx
import { Toggle } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/control/EnvelopeModule.jsx`:

```jsx
<Toggle value={cycle} onChange={onCycleChange} label="cyc" padding={0} />
```

From `kol-website/apps/web-cli/src/versions/a/pages.jsx`:

```jsx
<Toggle name="invert" label="invert" on={inv} onClick={() => setInv((v) => !v)} />
```

From `kol-monitor/src/modules/control/JoystickModule.jsx`:

```jsx
<Toggle value={snap} onChange={onSnapChange} label="snap" size="sm" horizontal />
```

From `kol-monitor/src/modules/control/PenModule.jsx`:

```jsx
<Toggle value={fill} onChange={onFillChange} label="FILL" size="sm" />
```

From `kol-monitor/src/modules/display/ConsoleModule.jsx`:

```jsx
<Toggle value={!mutes[i]} onChange={() => setMutes[i](!mutes[i])} label="on" size="sm" />
```
