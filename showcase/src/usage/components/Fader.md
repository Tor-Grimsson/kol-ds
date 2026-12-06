# Fader

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** value
- **Real-world usages found:** 8 across 6 files in 3 apps
- **Weighted inbound:** 18★ across 6 edges — 6×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/monitor/modules/display/ConsoleModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/display/ConsoleModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/parametric/CvSlider.jsx` |
| 3 | 1 | `kol-mirror/src/components/mixer/ChannelMaster.jsx` |
| 3 | 1 | `kol-monitor/src/modules/parametric/CvSlider.jsx` |
| 3 | 1 | `kol-monitor/src/stage/StageParams.jsx` |

## Import

```jsx
import { Fader } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/stage/StageParams.jsx`:

```jsx
<Fader
                  value={values[markKey(m)] ?? m.value ?? 0}
                  onChange={v => setValues(prev => ({ ...prev, [markKey(m)]: v }))}
                  min={m.min ?? 0}
                  max={m.max ?? 100}
                  direction="vertical"
                  height="100%"
                />
```

From `kol-fxr/src/monitor/modules/display/ConsoleModule.jsx`:

```jsx
<Fader value={lvls[i]} onChange={setLvls[i]} direction="vertical" height="100%" />
```

From `kol-mirror/src/components/mixer/ChannelMaster.jsx`:

```jsx
<Fader value={faderValue} onChange={onFaderChange} />
```

From `kol-fxr/src/monitor/modules/display/ConsoleModule.jsx`:

```jsx
<Fader value={masterLvl} onChange={setMasterLvl} direction="vertical" height="100%" />
```

From `kol-fxr/src/monitor/modules/parametric/CvSlider.jsx`:

```jsx
<Fader label={label} min={min} max={max} step={step} value={value} onChange={onChange} />
```
