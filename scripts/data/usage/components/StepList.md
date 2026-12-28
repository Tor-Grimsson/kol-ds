# StepList

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/morph/MorphTab.jsx#L184-L246`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr
- **Drawn by:** RailCameraPoses, RailForms

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/labs/Parts.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |

## Import

```jsx
import { StepList } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<StepList variant="rail" items={steps.map((s, i) => ({ id: i, label: stepLabel(s, i) }))} activeIndex={editing} onSelect={editStep} onRemove={removeStep} onMove={reorderStep} />
```

From `kol-fxr/src/editor/labs/Parts.jsx`:

```jsx
<StepList variant="labs" className="gap-2"
        items={rows.map(({ role, label }) => {
          const v = Number(layer[`${role}Opacity`] ?? DEFAULT_OPACITY[role])
          return {
            id: role, label, swatch: layer[role] ?? null, shown: v > 0,
            below: <ControlGroup className="inline-flex min-w-0 pl-5" readout="text" min={0} max={5} step={0.1} value={v} aria-label={`${label} opacity`} formatValue={(n) => n.toFixed(1)} onChange={(n) => setProp(`${role}Opacity`, n)}><ControlSlider />
```
