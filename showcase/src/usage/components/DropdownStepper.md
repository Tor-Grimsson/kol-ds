# DropdownStepper

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 6 across 2 files in 1 apps
- **Weighted inbound:** 8★ across 2 edges — 2×4★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 4 | 3 | `kol-fxr/src/editor/labs/Kinetic.jsx` |

## Import

```jsx
import { DropdownStepper } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Generative.jsx`:

```jsx
<DropdownStepper variant="kolbox" value={parent.label} options={tree.map((t) => t.label)} onChange={(l) => toType(tree.find((x) => x.label === l))}
                    onStep={(d) => toType(next(tree, parent, d))} prevLabel="Previous type" nextLabel="Next type" />
```

From `kol-fxr/src/editor/labs/Generative.jsx`:

```jsx
<DropdownStepper variant="kolbox" value={layer.presetId} options={subPresets.map((p) => ({ value: p.id, label: p.label }))} onChange={(id) => apply(presets.find((p) => p.id === id))}
          onStep={step} prevLabel="Previous preset (H)" nextLabel="Next preset (L)" />
```

From `kol-fxr/src/editor/labs/Kinetic.jsx`:

```jsx
<DropdownStepper variant="kolbox" value={type.label} options={KINETIC_TREE.map((t) => t.label)} onChange={(l) => toType(KINETIC_TREE.find((x) => x.label === l))}
          onStep={(d) => toType(next(KINETIC_TREE, type, d))} prevLabel="Previous type" nextLabel="Next type" />
```

From `kol-fxr/src/editor/labs/Kinetic.jsx`:

```jsx
<DropdownStepper variant="kolbox" value={current.sub} options={type.subs} onChange={(s) => onPick(firstOf(s))}
          onStep={(d) => onPick(firstOf(next(type.subs, current.sub, d)))} prevLabel="Previous category" nextLabel="Next category" />
```

From `kol-fxr/src/editor/labs/Kinetic.jsx`:

```jsx
<DropdownStepper variant="kolbox" value={current.id} options={presets.map((p) => ({ value: p.id, label: p.label }))} onChange={(id) => onPick(KINETIC_PRESETS.find((p) => p.id === id))}
          onStep={(d) => onPick(next(presets, presets.find((p) => p.id === current.id) ?? presets[0], d))} prevLabel="Previous preset" nextLabel="Next preset" />
```
