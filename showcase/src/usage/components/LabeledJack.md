# LabeledJack

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 276 across 58 files in 1 apps
- **Weighted inbound:** 213★ across 58 edges — 1×5★ · 37×4★ · 20×3★
- **Used in:** kol-monitor
- **Drawn by:** KnobCv, ModuleAttenuator, ModuleClock, ModuleClockDivider, ModuleColorizer, ModuleComparator, ModuleConsole, ModuleDelay, ModuleDither, ModuleEnvelope, ModuleExpression, ModuleFilter and 44 more, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 4 | `kol-monitor/src/modules/control/ClockDividerModule.jsx` |
| 4 | 32 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |
| 4 | 21 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 19 | `kol-monitor/src/modules/math/MathsModule.jsx` |
| 4 | 9 | `kol-monitor/src/modules/display/ConsoleModule.jsx` |
| 4 | 9 | `kol-monitor/src/modules/generators/NoiseModule.jsx` |
| 4 | 8 | `kol-monitor/src/modules/generators/RGBOscillatorModule.jsx` |
| 4 | 8 | `kol-monitor/src/modules/math/SwitchModule.jsx` |
| 4 | 7 | `kol-monitor/src/modules/generators/DitherModule.jsx` |
| 4 | 7 | `kol-monitor/src/modules/generators/SMX3Module.jsx` |
| 4 | 6 | `kol-monitor/src/modules/control/ExpressionModule.jsx` |
| 4 | 6 | `kol-monitor/src/modules/control/PenModule.jsx` |
| … | | _46 more_ |

## Import

```jsx
import { LabeledJack } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/display/OutputModule.jsx`:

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

From `kol-monitor/src/modules/display/RecorderModule.jsx`:

```jsx
<LabeledJack
              key={ch} type="in" port={ch} moduleId={id}
              active={connected[ch]}
              signalRef={{ get current() { return inputRefs.current[ch] } }}
              label={ch}
            />
```

From `kol-monitor/src/modules/control/ClockDividerModule.jsx`:

```jsx
<LabeledJack type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" />
```

From `kol-monitor/src/modules/control/ClockDividerModule.jsx`:

```jsx
<LabeledJack key={d} type="out" port={`d${d}`} moduleId={id} signalRef={outRefs[d]} label={d === 1 ? '1' : `1/${d}`} />
```

From `kol-monitor/src/modules/control/ClockDividerModule.jsx`:

```jsx
<LabeledJack type="in" port="rot" moduleId={id} active={rotConn} signalRef={rotRef} label="rot" />
```
