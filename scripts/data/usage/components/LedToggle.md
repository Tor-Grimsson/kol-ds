# LedToggle

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** switches
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 5 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-monitor
- **Drawn by:** EnvelopeGenerator, EnvelopeModeToggle, ModuleBody, ModuleConsole, ModuleDither, ModuleEnvelope, ModuleFrame, ModuleGenHifi, ModuleGenLofi, ModuleJoystick, ModuleKaleidoscope, ModuleLife and 10 more, which reach kol-fxr, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-monitor/src/field/OutlineBody.jsx` |
| 3 | 1 | `kol-monitor/src/field/FieldFrame.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFace.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFaceBefore.jsx` |

## Import

```jsx
import { LedToggle } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/field/FieldFrame.jsx`:

```jsx
<LedToggle value={powered && enabled} size="sm" onChange={() => {}} padding={0} />
```

From `kol-monitor/src/field/OutlineBody.jsx`:

```jsx
<LedToggle value={!!f.on.value} size="sm" onChange={() => f.on.onChange(!f.on.value)} />
```

From `kol-monitor/src/field/OutlineBody.jsx`:

```jsx
<LedToggle value={!!t.value} size="sm" onChange={() => t.onChange(!t.value)} />
```

From `kol-monitor/src/raster/faces/RasterFace.jsx`:

```jsx
<LedToggle size="sm" horizontal label={t.label} value={t.value} onChange={t.onChange} />
```

From `kol-monitor/src/raster/faces/RasterFaceBefore.jsx`:

```jsx
<LedToggle size="sm" label={p.label} value={p.value} onChange={p.onChange} />
```
