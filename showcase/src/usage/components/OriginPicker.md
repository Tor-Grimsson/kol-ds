# OriginPicker

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/properties/AutoLayout.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/TransformationsPanel.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/views/InfoBoxes.jsx` |

## Import

```jsx
import { OriginPicker } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/properties/AutoLayout.jsx`:

```jsx
<OriginPicker flow={al.direction === 'vertical' ? 'vertical' : 'horizontal'} className="[--kol-tone-bg:var(--kol-kolbox-field)]" ariaLabel="Alignment" value={[al.alignX, al.alignY]} onChange={([x, y]) => write({ alignX: x, alignY: y })} />
```

From `kol-fxr/src/typelab/TransformationsPanel.jsx`:

```jsx
<OriginPicker size="sm" ariaLabel="Transform origin" value={origin.pick} onChange={(pick) => setView({ origin: { ...origin, pick, at: null } })} />
```

From `kol-fxr/src/typelab/views/InfoBoxes.jsx`:

```jsx
<OriginPicker value={origin} onChange={setOrigin} ariaLabel="Origin" size="xs" />
```
