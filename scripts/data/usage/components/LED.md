# LED

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 17 across 11 files in 3 apps
- **Weighted inbound:** 36★ across 11 edges: 3×4★ · 8×3★
- **Used in:** kol-mirror, kol-monitor, kol-website
- **Drawn by:** ModuleBody, ModuleClock, ModuleMaths, ModuleNoise, ModuleQuadVCA, ModuleSequencer, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 4 | 3 | `kol-monitor/src/field/OutlineBody.jsx` |
| 4 | 3 | `kol-website/apps/cli/src/sketches/c/instrument/index.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/RecorderUnit.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/TrailUnit.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/modules/ModuleFrame.jsx` |
| 3 | 1 | `kol-mirror/src/components/mixer/ChannelMaster.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFace.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFaceBefore.jsx` |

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

From `kol-monitor/src/field/OutlineBody.jsx`:

```jsx
<LED active size="sm" color={i === current ? 'red' : GATE_LED[gates[i]] ?? 'red'} />
```

From `kol-website/apps/cli/src/sketches/c/instrument/index.jsx`:

```jsx
<LED on={rig.power} ink={rig.ink} size={10} />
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
