# EndPointSelect

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr
- **Drawn by:** PopoverStroke

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/shell/Properties.jsx` |

## Import

```jsx
import { EndPointSelect } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<EndPointSelect start end={ends[0]} onChange={(v) => w([v, ends[1]])} className="w-full" />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<EndPointSelect end={ends[1]} onChange={(v) => w([ends[0], v])} className="w-full" />
```
