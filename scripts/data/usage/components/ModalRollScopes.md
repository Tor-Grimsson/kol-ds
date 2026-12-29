# ModalRollScopes

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 3 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr
- **Drawn by:** RailRandomiser

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 3 | 1 | `kol-fxr/src/editor/randomiser/WorkRandomiser.jsx` |

## Import

```jsx
import { ModalRollScopes } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Generative.jsx`:

```jsx
<ModalRollScopes open={scopesOpen} onClose={() => setScopesOpen(false)} schema={schema} layer={layer} />
```

From `kol-fxr/src/editor/randomiser/WorkRandomiser.jsx`:

```jsx
<ModalRollScopes open={scopesOpen} onClose={() => setScopesOpen(false)} {...e.rollScopes} />
```
