# PaletteHarmonyWheel

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding`
- **Origin:** `kol-ds-fxr/src/editor/color/PaletteHarmonyWheel.jsx#L1-L168`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-atlas, kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/workspace/src/components/graphics/ColorLab.jsx` |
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

From `kol-atlas/apps/workspace/src/components/graphics/ColorLab.jsx`:

```jsx
<PaletteHarmonyWheel size={220} hue={c.h} harmony={c.harmony} saturation={c.s} lightness={c.l} onHueChange={(hh) => set({ base: hslToHex(hh, c.s, c.l).toUpperCase() })} />
```
