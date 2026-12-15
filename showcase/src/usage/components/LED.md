# LED

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 26 across 13 files in 2 apps
- **Weighted inbound:** 42★ across 13 edges — 3×4★ · 10×3★
- **Used in:** kol-mirror, kol-monitor
- **Drawn by:** ModuleClock, ModuleMaths, ModuleNoise, ModuleQuadVCA, ModuleSequencer, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 6 | `kol-monitor/src/modules/math/MathsModule.jsx` |
| 4 | 6 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/generators/NoiseModule.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/RecorderUnit.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/TrailUnit.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/modules/ModuleFrame.jsx` |
| 3 | 1 | `kol-mirror/src/components/mixer/ChannelMaster.jsx` |
| 3 | 1 | `kol-monitor/src/modules/control/ClockModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/control/SequencerModule.jsx` |
| … | | _1 more_ |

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

From `kol-monitor/src/modules/control/SequencerModule.jsx`:

```jsx
<LED active={true} size="sm" color={ledColor(gates[globalIdx], globalIdx === currentStep)} />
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

From `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx`:

```jsx
<LED active={fxItem.enabled} size="md" onClick={() => update({ enabled: !fxItem.enabled })} />
```
