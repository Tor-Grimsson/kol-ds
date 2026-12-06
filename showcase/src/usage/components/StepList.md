# StepList

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/compose/inspectors/PenroseLayers.jsx` |

## Import

```jsx
import { StepList } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/compose/inspectors/PenroseLayers.jsx`:

```jsx
<StepList
        size={cs}
        items={rows.map(({ role, label }) => {
          const key = `${role}Opacity`
          const v = Number(layer[key] ?? DEFAULT_OPACITY[role])
          return {
            id: role, label, swatch: layer[role] ?? null, shown: v > 0,
            control: <Slider min={0} max={5} step={0.1} value={v} onChange={(n) => setProp(key, n)} formatValue={(n) => n.toFixed(1)} displayWidth={3} readoutPreset="rail" className="w-full min-w-0" aria-label={`${label} opacity`} />
```
