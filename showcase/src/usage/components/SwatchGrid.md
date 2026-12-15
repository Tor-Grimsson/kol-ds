# SwatchGrid

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr
- **Drawn by:** ColorPickerPopover, PopoverPaint, PopoverSolid, RailTweaks, WindowSwatches, which reach kol-atlas, kol-branding, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Pattern.jsx` |

## Import

```jsx
import { SwatchGrid } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/properties/Pattern.jsx`:

```jsx
<SwatchGrid colors={swatches} value={current?.toUpperCase?.()} onChange={onColor} />
```
