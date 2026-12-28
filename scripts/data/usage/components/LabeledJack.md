# LabeledJack

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 5 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-monitor
- **Drawn by:** KnobCv, ModuleAttenuator, ModuleClock, ModuleClockDivider, ModuleColorizer, ModuleComparator, ModuleConsole, ModuleDelay, ModuleDither, ModuleEnvelope, ModuleExpression, ModuleFilter and 39 more, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-monitor/src/modules/display/SlitEchoModule.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFace.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFaceBefore.jsx` |

## Import

```jsx
import { LabeledJack } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/display/SlitEchoModule.jsx`:

```jsx
<LabeledJack jackComponent={JackSocket} type="out" port="out" moduleId={face.id} signalRef={outRef} label="out" size="sm" />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<LabeledJack type="in" port="in" moduleId={STAGE_OUT_ID} active={!!monitorCable} label="in" />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<LabeledJack type="out" port="out" moduleId={STAGE_OUT_ID} active={monitorOut} label="out" />
```

From `kol-monitor/src/raster/faces/RasterFace.jsx`:

```jsx
<LabeledJack key={`${type}:${j.port}`} jackComponent={JackSocket} type={type} port={j.port} moduleId={id} active={j.active} signalRef={j.signalRef} label={j.label ?? j.port} />
```

From `kol-monitor/src/raster/faces/RasterFaceBefore.jsx`:

```jsx
<LabeledJack key={j.port} jackComponent={JackSocket} type={type} port={j.port} moduleId={id} active={j.active} signalRef={j.signalRef} label={j.label ?? j.port} size="sm" />
```
