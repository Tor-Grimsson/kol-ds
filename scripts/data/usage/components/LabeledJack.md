# LabeledJack

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 13 across 6 files in 1 apps
- **Weighted inbound:** 19★ across 6 edges: 1×4★ · 5×3★
- **Used in:** kol-monitor
- **Drawn by:** KnobCv, ModuleAttenuator, ModuleClock, ModuleClockDivider, ModuleColorizer, ModuleComparator, ModuleConsole, ModuleDelay, ModuleDither, ModuleEnvelope, ModuleExpression, ModuleFilter and 39 more

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 6 | `kol-monitor/src/modules/control/PenFace.jsx` |
| 3 | 2 | `kol-monitor/src/modules/math/V2SModule.jsx` |
| 3 | 2 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-monitor/src/modules/display/SlitEchoModule.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFace.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFaceBefore.jsx` |

## Import

```jsx
import { LabeledJack } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/control/PenFace.jsx`:

```jsx
<LabeledJack jackComponent={jack} type="in" port="tk" moduleId={id} active={thkConn} signalRef={thkInRef} label="in" size="sm" />
```

From `kol-monitor/src/modules/control/PenFace.jsx`:

```jsx
<LabeledJack jackComponent={jack} type="in" port="ds" moduleId={id} active={dshConn} signalRef={dshInRef} label="in" size="sm" />
```

From `kol-monitor/src/modules/control/PenFace.jsx`:

```jsx
<LabeledJack jackComponent={jack} type="in" port="gp" moduleId={id} active={gapConn} signalRef={gapInRef} label="in" size="sm" />
```

From `kol-monitor/src/modules/control/PenFace.jsx`:

```jsx
<LabeledJack jackComponent={jack} type="in" port="op" moduleId={id} active={opConn} signalRef={opInRef} label="in" size="sm" />
```

From `kol-monitor/src/modules/control/PenFace.jsx`:

```jsx
<LabeledJack jackComponent={jack} type="in" port="clr" moduleId={id} active={colorConn} signalRef={colorInRef} label="color" />
```
