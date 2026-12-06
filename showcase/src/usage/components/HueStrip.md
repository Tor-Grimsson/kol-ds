# HueStrip

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowColor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/PopoverPaint.jsx` |

## Import

```jsx
import { HueStrip } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/windows/WindowColor.jsx`:

```jsx
<HueStrip variant="kolbox" hue={hsv.h} onChange={(h) => set(hsvToHex({ ...hsv, h }))} />
```

From `kol-fxr/src/editor/ui/PopoverPaint.jsx`:

```jsx
<HueStrip variant="kolbox" hue={hsv.hue} onChange={(h) => set({ ...hsv, hue: h })} />
```
