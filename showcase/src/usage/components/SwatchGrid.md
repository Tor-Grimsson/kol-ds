# SwatchGrid

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 5 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/ui/PopoverPaint.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Pattern.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowSwatches.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/RailTweaks.jsx` |

## Import

```jsx
import { SwatchGrid } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/properties/Pattern.jsx`:

```jsx
<SwatchGrid colors={swatches} value={current?.toUpperCase?.()} onChange={onColor} />
```

From `kol-fxr/src/editor/shell/windows/WindowSwatches.jsx`:

```jsx
<SwatchGrid colors={[...new Set(shown.map((x) => x.hex))]} value={currentHex?.toUpperCase()} onChange={pick} />
```

From `kol-fxr/src/editor/ui/PopoverPaint.jsx`:

```jsx
<SwatchGrid colors={colors} value={value?.toUpperCase()} onChange={(c) => onPick(c, 100)} />
```

From `kol-fxr/src/editor/ui/PopoverPaint.jsx`:

```jsx
<SwatchGrid colors={colors} value={hex} onChange={(c) => set(toHsv(c))} />
```

From `kol-fxr/src/editor/ui/RailTweaks.jsx`:

```jsx
<SwatchGrid colors={s.options} value={value} onChange={(v) => { onChange(v); setOpen(false) }} />
```
