# LabeledJack

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Real-world usages found:** 529 across 114 files in 2 apps
- **Weighted inbound:** 419★ across 114 edges — 2×5★ · 73×4★ · 39×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 4 | `kol-fxr/src/monitor/modules/control/ClockDividerModule.jsx` |
| 5 | 4 | `kol-monitor/src/modules/control/ClockDividerModule.jsx` |
| 4 | 32 | `kol-fxr/src/monitor/modules/math/MagnetoModule.jsx` |
| 4 | 32 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |
| 4 | 20 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 19 | `kol-fxr/src/monitor/modules/math/MathsModule.jsx` |
| 4 | 19 | `kol-monitor/src/modules/math/MathsModule.jsx` |
| 4 | 9 | `kol-fxr/src/monitor/modules/display/ConsoleModule.jsx` |
| 4 | 9 | `kol-fxr/src/monitor/modules/generators/NoiseModule.jsx` |
| 4 | 9 | `kol-monitor/src/modules/display/ConsoleModule.jsx` |
| 4 | 9 | `kol-monitor/src/modules/generators/NoiseModule.jsx` |
| 4 | 8 | `kol-fxr/src/monitor/modules/generators/RGBOscillatorModule.jsx` |
| … | | _102 more_ |

## Import

```jsx
import { LabeledJack } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/display/OutputModule.jsx`:

```jsx
<LabeledJack
              key={ch}
              type="in"
              port={ch}
              moduleId={id}
              active={connected[ch]}
              signalRef={{ get current() { return inputRefs.current[ch] } }}
              label={ch}
            />
```

From `kol-fxr/src/monitor/modules/display/RecorderModule.jsx`:

```jsx
<LabeledJack
              key={ch} type="in" port={ch} moduleId={id}
              active={connected[ch]}
              signalRef={{ get current() { return inputRefs.current[ch] } }}
              label={ch}
            />
```

From `kol-fxr/src/monitor/modules/control/ClockDividerModule.jsx`:

```jsx
<LabeledJack type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" />
```

From `kol-fxr/src/monitor/modules/control/ClockDividerModule.jsx`:

```jsx
<LabeledJack key={d} type="out" port={`d${d}`} moduleId={id} signalRef={outRefs[d]} label={d === 1 ? '1' : `1/${d}`} />
```

From `kol-fxr/src/monitor/modules/control/ClockDividerModule.jsx`:

```jsx
<LabeledJack type="in" port="rot" moduleId={id} active={rotConn} signalRef={rotRef} label="rot" />
```
