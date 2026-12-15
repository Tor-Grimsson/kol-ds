# JackSocket

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 41 across 15 files in 2 apps
- **Weighted inbound:** 50★ across 15 edges — 5×4★ · 10×3★
- **Used in:** kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 10 | `kol-monitor/src/modules/math/MultModule.jsx` |
| 4 | 6 | `kol-monitor/src/modules/math/MathsModule.jsx` |
| 4 | 6 | `kol-monitor/src/modules/math/TransformModule.jsx` |
| 4 | 4 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 3 | `kol-monitor/src/modules/math/WaveshaperModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/math/FilterModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/math/ReverbModule.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx` |
| 3 | 1 | `kol-monitor/src/modules/control/ComparatorModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/control/ConstantModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/display/ScopeModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/generators/RampModule.jsx` |
| … | | _3 more_ |

## Import

```jsx
import { JackSocket } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/control/ConstantModule.jsx`:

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

From `kol-monitor/src/modules/display/ScopeModule.jsx`:

```jsx
<JackSocket type="in" port="pen" moduleId={id} active={penConnected} signalRef={penRef} />
```

From `kol-monitor/src/modules/generators/RampModule.jsx`:

```jsx
<JackSocket type="in" port="rateCV" moduleId={id} active={rateCvConn} signalRef={rateCvRef} size="sm" />
```
