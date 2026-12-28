# Bezier

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 1 | `kol-fxr/src/morfx/MorfxScreen.jsx` |

## Import

```jsx
import { Bezier } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<Bezier value={points ?? RESPONSES.linear} onChange={onChange} size="xs" ariaLabel="Response curve" className="size-full" />
```

From `kol-fxr/src/morfx/MorfxScreen.jsx`:

```jsx
<Bezier value={s.curve} onChange={(v) => set('curve', v)} size="xs" ariaLabel="Falloff curve" className="size-full" />
```
