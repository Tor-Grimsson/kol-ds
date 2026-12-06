# Stepper

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 25 across 10 files in 4 apps
- **Weighted inbound:** 34★ across 10 edges — 4×4★ · 6×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 6 | `kol-fxr/src/writer/Rich.jsx` |
| 4 | 6 | `kol-website/apps/record/src/folio/Rich.jsx` |
| 4 | 3 | `kol-fxr/src/monitor/modules/display/RecorderModule.jsx` |
| 4 | 3 | `kol-monitor/src/modules/display/RecorderModule.jsx` |
| 3 | 2 | `kol-mirror/src/components/mirror/StudioRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/color/PaletteBody.jsx` |
| 3 | 1 | `kol-fxr/src/editor/modes/pattern/RuleRow.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/display/RasterModule.jsx` |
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

From `kol-website/apps/record/src/folio/Rich.jsx`:

```jsx
<Stepper label="Line height multiple" unit="times" step={0.05} {...field('multiple')} />
```

From `kol-fxr/src/editor/color/PaletteBody.jsx`:

```jsx
<Stepper size={cs} min={2} max={8} value={items.length} onChange={(e) => changeCount(e.target.value)} className="w-16" aria-label="Colors" />
```
