# ControlKnob

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** value
- **Family:** none
- **Tags:** `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 38 across 12 files in 3 apps
- **Weighted inbound:** 41★ across 12 edges: 5×4★ · 7×3★
- **Used in:** kol-mirror, kol-monitor, kol-website
- **Drawn by:** EnvelopeGenerator, EnvelopeModeToggle, KnobCv, Modulatable, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 12 | `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx` |
| 4 | 6 | `kol-mirror/src/components/hall-of-mirrors/SymphonyMixer.jsx` |
| 4 | 5 | `kol-mirror/src/components/hall-of-mirrors/PlaybackModule.jsx` |
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx` |
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/modules/GeneratorModule.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/modules/TapeModule.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/SymphonyViewport.jsx` |
| 3 | 1 | `kol-mirror/src/components/mixer/ChannelMaster.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFace.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFaceBefore.jsx` |
| 3 | 1 | `kol-website/apps/cli/src/sketches/c/instrument/index.jsx` |

## Import

```jsx
import { ControlKnob } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx`:

```jsx
<ControlKnob variant="panel" size="md" defaultValue={0} />
```

From `kol-monitor/src/raster/faces/RasterFace.jsx`:

```jsx
<ControlKnob variant="panel" size="xs" {...knob} />
```

From `kol-website/apps/cli/src/sketches/c/instrument/index.jsx`:

```jsx
<ControlKnob variant="panel" size="md" label={label} value={value} min={0} max={steps - 1} defaultValue={0} onChange={(v) => onChange(Math.round(v))} />
```

From `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx`:

```jsx
<ControlKnob variant="panel" size="sm" defaultValue={0} />
```

From `kol-mirror/src/components/hall-of-mirrors/PlaybackModule.jsx`:

```jsx
<ControlKnob variant="panel" size="lg" defaultValue={100} />
```
