# OriginPicker

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr
- **Drawn by:** TransformationsPanel, TypeInfoLetter, TypeInfoSelection

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/properties/AutoLayout.jsx` |

## Import

```jsx
import { OriginPicker } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/properties/AutoLayout.jsx`:

```jsx
<OriginPicker flow={al.direction === 'vertical' ? 'vertical' : 'horizontal'} className="[--kol-tone-bg:var(--kol-kolbox-field)]" ariaLabel="Alignment" value={[al.alignX, al.alignY]} onChange={([x, y]) => write({ alignX: x, alignY: y })} />
```
