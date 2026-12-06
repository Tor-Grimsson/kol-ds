# WheelTriangle

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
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
import { WheelTriangle } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/windows/WindowColor.jsx`:

```jsx
<WheelTriangle variant="kolbox" hue={hsv.h} sat={hsv.s * 100} val={hsv.v * 100}
            onChangeHue={(h) => set(hsvToHex({ ...hsv, h }))}
            onChangeSV={(s, v) => set(hsvToHex({ h: hsv.h, s: s / 100, v: v / 100 }))} />
```
