# EffectBody

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |

## Import

```jsx
import { EffectBody } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<EffectBody key={layer.id} layer={layer} tab={current} />
```

From `kol-fxr/src/editor/shell/properties/Parameters.jsx`:

```jsx
<EffectBody layer={layer} tab={tab} editor />
```
