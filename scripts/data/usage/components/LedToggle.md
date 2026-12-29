# LedToggle

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** switches
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 7 across 5 files in 1 apps
- **Weighted inbound:** 15★ across 5 edges: 5×3★
- **Used in:** kol-monitor
- **Drawn by:** EnvelopeGenerator, EnvelopeModeToggle, ModuleBody, ModuleConsole, ModuleDither, ModuleEnvelope, ModuleFrame, ModuleGenHifi, ModuleGenLofi, ModuleJoystick, ModuleKaleidoscope, ModuleLife and 10 more, which reach kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-monitor/src/field/OutlineBody.jsx` |
| 3 | 2 | `kol-monitor/src/modules/control/PenFace.jsx` |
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

From `kol-monitor/src/modules/control/PenFace.jsx`:

```jsx
<LedToggle value={lofi} onChange={onLofiChange} label="LOFI" size="sm" />
```

From `kol-monitor/src/modules/control/PenFace.jsx`:

```jsx
<LedToggle value={fill} onChange={onFillChange} label="FILL" size="sm" />
```
