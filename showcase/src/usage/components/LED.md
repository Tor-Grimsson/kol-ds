# LED

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Real-world usages found:** 37 across 18 files in 3 apps
- **Weighted inbound:** 58★ across 18 edges — 4×4★ · 14×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 6 | `kol-fxr/src/monitor/modules/math/MathsModule.jsx` |
| 4 | 6 | `kol-monitor/src/modules/math/MathsModule.jsx` |
| 4 | 6 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 3 | 2 | `kol-fxr/src/monitor/modules/generators/NoiseModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/generators/NoiseModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/control/ClockModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/control/SequencerModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/math/QuadVCAModule.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/RecorderUnit.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx` |
| … | | _6 more_ |

## Import

```jsx
import { LED } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx`:

```jsx
<LED
                    active={fxItem.enabled}
                    size="md"
                    onClick={() => {
                      const next = [...fx]
                      next[fi] = { ...next[fi], enabled: !next[fi].enabled }
                      onFxChange(next)
                    }}
                  />
```

From `kol-fxr/src/monitor/modules/control/SequencerModule.jsx`:

```jsx
<LED active={true} size="sm" color={ledColor(gates[globalIdx], globalIdx === currentStep)} />
```

From `kol-monitor/src/modules/control/ClockModule.jsx`:

```jsx
<LED active={clockPulse} color="yellow" />
```

From `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx`:

```jsx
<LED
              active={fxItem.enabled}
              size="md"
              onClick={() => {
                const next = [...fx]
                next[fi] = { ...next[fi], enabled: !next[fi].enabled }
                onFxChange(next)
              }}
            />
```

From `kol-mirror/src/components/hall-of-mirrors/TrailUnit.jsx`:

```jsx
<LED
            active={feedback?.enabled}
            size="md"
            onClick={() => onFeedbackChange({ ...feedback, enabled: !feedback?.enabled })}
          />
```
