# ModuleRow

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** frames
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 5 across 3 files in 1 apps
- **Weighted inbound:** 10★ across 3 edges — 1×4★ · 2×3★
- **Used in:** kol-monitor
- **Drawn by:** ModuleComparator, ModuleRamp, ModuleReverb, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-monitor/src/modules/math/ReverbModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/control/ComparatorModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/generators/RampModule.jsx` |

## Import

```jsx
import { ModuleRow } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/control/ComparatorModule.jsx`:

```jsx
<ModuleRow>
            <JackSocket type="in" port="thrCV" moduleId={id} active={thrCvConn} signalRef={thrCvRef} size="sm" />
```

From `kol-monitor/src/modules/generators/RampModule.jsx`:

```jsx
<ModuleRow>
          <JackSocket type="in" port="rateCV" moduleId={id} active={rateCvConn} signalRef={rateCvRef} size="sm" />
```

From `kol-monitor/src/modules/math/ReverbModule.jsx`:

```jsx
<ModuleRow>
              <Knob value={mix} onChange={onMixChange} label="mix" variant="row-right" />
```

From `kol-monitor/src/modules/math/ReverbModule.jsx`:

```jsx
<ModuleRow>
              <JackSocket type="in" port="sizeCV" moduleId={id} active={sizeCvConn} signalRef={sizeCvRef} size="sm" />
```

From `kol-monitor/src/modules/math/ReverbModule.jsx`:

```jsx
<ModuleRow>
              <JackSocket type="in" port="decayCV" moduleId={id} active={decayCvConn} signalRef={decayCvRef} size="sm" />
```
