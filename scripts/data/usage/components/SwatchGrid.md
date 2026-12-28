# SwatchGrid

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr
- **Drawn by:** PickerFill, RailTweaks, WindowSwatches, which reach kol-branding, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Pattern.jsx` |
| 3 | 1 | `kol-fxr/src/fx/SourceRail.jsx` |

## Import

```jsx
import { SwatchGrid } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/properties/Pattern.jsx`:

```jsx
<SwatchGrid colors={swatches} value={current?.toUpperCase?.()} onChange={onColor} />
```

From `kol-fxr/src/fx/SourceRail.jsx`:

```jsx
<SwatchGrid colors={BASIC} value={s.model.color} onChange={(c) => model('color', c)} />
```
