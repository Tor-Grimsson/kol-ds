# PaletteHarmonyWheel

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding`
- **Origin:** `kol-ds-fxr/src/editor/color/PaletteHarmonyWheel.jsx#L1-L168`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |

## Import

```jsx
import { PaletteHarmonyWheel } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/ColorLab.jsx`:

```jsx
<PaletteHarmonyWheel size={size} hue={base.h} saturation={base.s} lightness={base.l} harmony={WHEEL_HARMONIES.includes(c.relation) ? c.relation : 'analogous'}
          onHueChange={(hue) => regenerate({ base: hslToHex(hue, base.s, base.l).toUpperCase() })} />
```
