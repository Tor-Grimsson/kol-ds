# ColorRamp

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding`
- **Origin:** `kol-monorepo/apps/brand/src/components/sections/ColorRamp.jsx#L1-L129`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |

## Import

```jsx
import { ColorRamp } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx`:

```jsx
<ColorRamp key={r.id} label={r.label} note={r.note} anchor={`${r.id}-${r.anchor}`}
            colors={(r.stops ?? []).map((st) => [`${r.id}-${st.stop}`, st.value])} />
```
