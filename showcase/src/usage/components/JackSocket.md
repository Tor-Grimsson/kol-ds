# JackSocket

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Real-world usages found:** 76 across 28 files in 3 apps
- **Weighted inbound:** 95★ across 28 edges — 2×5★ · 7×4★ · 19×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 10 | `kol-fxr/src/monitor/modules/math/MultModule.jsx` |
| 5 | 10 | `kol-monitor/src/modules/math/MultModule.jsx` |
| 4 | 6 | `kol-fxr/src/monitor/modules/math/MathsModule.jsx` |
| 4 | 6 | `kol-fxr/src/monitor/modules/math/TransformModule.jsx` |
| 4 | 6 | `kol-monitor/src/modules/math/MathsModule.jsx` |
| 4 | 6 | `kol-monitor/src/modules/math/TransformModule.jsx` |
| 4 | 3 | `kol-fxr/src/monitor/modules/math/WaveshaperModule.jsx` |
| 4 | 3 | `kol-monitor/src/modules/math/WaveshaperModule.jsx` |
| 4 | 3 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 3 | 2 | `kol-fxr/src/monitor/modules/math/FilterModule.jsx` |
| 3 | 2 | `kol-fxr/src/monitor/modules/math/ReverbModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/math/FilterModule.jsx` |
| … | | _16 more_ |

## Import

```jsx
import { JackSocket } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/control/ConstantModule.jsx`:

```jsx
<JackSocket
          type="out"
          port="value"
          moduleId={id}
          signalRef={outputRef}
          label="out"
        />
```

From `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx`:

```jsx
<JackSocket type={source ? 'out' : 'in'} active={connected} pending={pending || isOver || jacks?.dragging === jackId} dimPending={!!onDrop && !!jacks?.dragging} color={color} title={title} />
```

From `kol-monitor/src/modules/control/ComparatorModule.jsx`:

```jsx
<JackSocket type="in" port="thrCV" moduleId={id} active={thrCvConn} signalRef={thrCvRef} size="sm" />
```

From `kol-fxr/src/monitor/modules/display/ScopeModule.jsx`:

```jsx
<JackSocket type="in" port="pen" moduleId={id} active={penConnected} signalRef={penRef} />
```

From `kol-fxr/src/monitor/modules/generators/RampModule.jsx`:

```jsx
<JackSocket type="in" port="rateCV" moduleId={id} active={rateCvConn} signalRef={rateCvRef} size="sm" />
```
