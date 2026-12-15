# GlyphCell

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Type lab
- **Tags:** `family/type-lab` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr
- **Drawn by:** EditBar, FontBar

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/typelab/views/FontView.jsx` |

## Import

```jsx
import { GlyphCell } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/typelab/views/FontView.jsx`:

```jsx
<GlyphCell key={g.char} tile={tiles[g.char]} params={params} cap={45 * size} name={Math.max(6, Math.round(16 * size))} selected={g.char === selected} label={labels[g.char]}
              onClick={() => onSelect(g.char)} onDoubleClick={() => onOpen(g.char)} style={{ height: h }} />
```
