# SBSquare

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
import { SBSquare } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/windows/WindowColor.jsx`:

```jsx
<SBSquare variant="kolbox" hue={hsv.h} sat={hsv.s * 100} val={hsv.v * 100} onChange={(sat, val) => set(hsvToHex({ ...hsv, s: sat / 100, v: val / 100 }))} className="rounded-control" />
```

From `kol-fxr/src/editor/ui/PopoverPaint.jsx`:

```jsx
<SBSquare variant="kolbox" hue={hsv.hue} sat={hsv.sat} val={hsv.val} onChange={(sat, val) => set({ ...hsv, sat, val })} className="rounded-sm" />
```
