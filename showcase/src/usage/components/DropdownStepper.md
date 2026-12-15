# DropdownStepper

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges — 1×4★
- **Used in:** kol-fxr
- **Drawn by:** KineticPanel

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/labs/Generative.jsx` |

## Import

```jsx
import { DropdownStepper } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Generative.jsx`:

```jsx
<DropdownStepper fused={false} value={parent.label} options={tree.map((t) => t.label)} onChange={(l) => toType(tree.find((x) => x.label === l))}
                    onStep={(d) => toType(next(tree, parent, d))} prevLabel="Previous type" nextLabel="Next type" />
```

From `kol-fxr/src/editor/labs/Generative.jsx`:

```jsx
<DropdownStepper fused={false} value={layer.presetId} options={subPresets.map((p) => ({ value: p.id, label: p.label }))} onChange={(id) => apply(presets.find((p) => p.id === id))}
          onStep={step} prevLabel="Previous preset (H)" nextLabel="Next preset (L)" />
```

From `kol-fxr/src/editor/labs/Generative.jsx`:

```jsx
<DropdownStepper fused={false} value={sub} options={subs} onChange={toSub} onStep={(d) => toSub(next(subs, sub, d))} prevLabel="Previous category" nextLabel="Next category" />
```
