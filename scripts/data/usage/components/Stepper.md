# Stepper

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr, kol-monitor
- **Drawn by:** ModuleRaster, ModuleRecorder

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/modes/pattern/RuleRow.jsx` |
| 3 | 1 | `kol-monitor/src/raster/faces/RasterFaceBefore.jsx` |

## Import

```jsx
import { Stepper } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/modes/pattern/RuleRow.jsx`:

```jsx
<Stepper
      size="xs"
      value={value}
      min={min}
      max={max}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full"
    />
```

From `kol-monitor/src/raster/faces/RasterFaceBefore.jsx`:

```jsx
<Stepper size="xs" className="uppercase" options={p.options.map(name)} value={name(at)}
          onChange={(e) => p.onChange((p.options.find((o) => name(o) === e.target.value) ?? p.options[0]).value)} />
```
