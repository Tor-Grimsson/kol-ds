# SwatchStack

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowColor.jsx` |

## Import

```jsx
import { SwatchStack } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/windows/WindowColor.jsx`:

```jsx
<SwatchStack variant="square" fillColor={target.fillHex} strokeColor={target.strokeHex} activePaint={target.activePaint} onPick={target.setActivePaint}
          onSwap={target.swap} onClear={() => target.onChange(null)} fillLabel="Fill" strokeLabel="Stroke" swapLabel="Swap fill and stroke" clearLabel="None" />
```
