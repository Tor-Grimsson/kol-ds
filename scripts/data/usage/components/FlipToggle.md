# FlipToggle

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** switches
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-monitor
- **Drawn by:** ModuleAttenuator, ModuleBody, ModuleClock, ModuleMagneto, ModuleMonitor, ModuleNoise, ModuleQuadVCA, ModuleRecorder, ModuleSequencer, ModuleSlitEcho, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-monitor/src/field/OutlineBody.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFace.jsx` |

## Import

```jsx
import { FlipToggle } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/field/OutlineBody.jsx`:

```jsx
<FlipToggle value={gates[i]} onChange={(g) => onGate(i, g)} positions={3} />
```

From `kol-monitor/src/field/OutlineBody.jsx`:

```jsx
<FlipToggle value={!!f.value} onChange={f.onChange} labelA={f.labelA} labelB={f.labelB} />
```

From `kol-monitor/src/raster/faces/RasterFace.jsx`:

```jsx
<FlipToggle variant="horizontal" value={p.value === p.options[0].value} onChange={(first) => p.onChange(p.options[first ? 0 : 1].value)} labelA={name(p.options[0])} labelB={name(p.options[1])} />
```
