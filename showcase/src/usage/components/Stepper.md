# Stepper

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 8 across 5 files in 3 apps
- **Weighted inbound:** 16★ across 5 edges — 1×4★ · 4×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor
- **Drawn by:** ModuleRaster, ModuleRecorder, PaletteBody, PropertyInput, Rich

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-monitor/src/modules/display/RecorderModule.jsx` |
| 3 | 2 | `kol-mirror/src/components/mirror/StudioRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/modes/pattern/RuleRow.jsx` |
| 3 | 1 | `kol-monitor/src/modules/display/RasterModule.jsx` |
| 3 | 1 | `kol-monitor/src/pages/dev/ControlsAbPage.jsx` |

## Import

```jsx
import { Stepper } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/modes/pattern/RuleRow.jsx`:

```jsx
<Stepper
      size="sm"
      value={value}
      min={min}
      max={max}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full"
    />
```

From `kol-mirror/src/components/mirror/StudioRail.jsx`:

```jsx
<Stepper value={w} onChange={(e) => { const n = Number(e.target.value); if (e.target.value !== '' && !isNaN(n)) setW(n) }} min={100} max={4096} style={{ width: 72 }} />
```

From `kol-monitor/src/modules/display/RasterModule.jsx`:

```jsx
<Stepper size="xs" layout="inline" className="uppercase" options={MODES} value={mode} onChange={(e) => onModeChange(e.target.value)} />
```

From `kol-mirror/src/components/mirror/StudioRail.jsx`:

```jsx
<Stepper value={h} onChange={(e) => { const n = Number(e.target.value); if (e.target.value !== '' && !isNaN(n)) setH(n) }} min={100} max={4096} style={{ width: 72 }} />
```

From `kol-monitor/src/modules/display/RecorderModule.jsx`:

```jsx
<Stepper size="xs" layout="inline" className="uppercase" options={RES_OPTIONS} value={resolution} onChange={(e) => setResolution(e.target.value)} />
```
