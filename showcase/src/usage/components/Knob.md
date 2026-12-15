# Knob

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 176 across 49 files in 3 apps
- **Weighted inbound:** 173★ across 49 edges — 26×4★ · 23×3★
- **Used in:** kol-mirror, kol-monitor, kol-website
- **Drawn by:** EnvelopeGenerator, EnvelopeModeToggle, KnobCv, Modulatable, ModuleAttenuator, ModuleColorizer, ModuleDelay, ModuleFilter, ModuleKaleidoscope, ModuleMagneto, ModuleMaths, ModuleMixer and 9 more, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 16 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |
| 4 | 12 | `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx` |
| 4 | 10 | `kol-monitor/src/modules/math/MathsModule.jsx` |
| 4 | 9 | `kol-monitor/src/modules/generators/SMX3Module.jsx` |
| 4 | 8 | `kol-monitor/src/modules/display/ConsoleModule.jsx` |
| 4 | 8 | `kol-monitor/src/modules/display/SlitEchoModule.jsx` |
| 4 | 8 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 6 | `kol-mirror/src/components/hall-of-mirrors/SymphonyMixer.jsx` |
| 4 | 6 | `kol-monitor/src/modules/math/TransformModule.jsx` |
| 4 | 5 | `kol-mirror/src/components/hall-of-mirrors/PlaybackModule.jsx` |
| 4 | 5 | `kol-monitor/src/modules/control/PenModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/control/EnvelopeModule.jsx` |
| … | | _37 more_ |

## Import

```jsx
import { Knob } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx`:

```jsx
<Knob variant="panel" size="lg" defaultValue={0} />
```

From `kol-monitor/src/modules/control/ClockModule.jsx`:

```jsx
<Knob value={bpm} onChange={onBpmChange} min={20} max={300} label="BPM" />
```

From `kol-website/apps/web-cli/src/versions/c/index.jsx`:

```jsx
<Knob name="bpm-knob" label="Tempo" t={(120 - 60) / 140} onChange={(t) =>
```

From `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx`:

```jsx
<Knob variant="panel" size="md" defaultValue={0} />
```

From `kol-mirror/src/components/hall-of-mirrors/PlaybackModule.jsx`:

```jsx
<Knob variant="panel" size="xl" defaultValue={100} />
```
