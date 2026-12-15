# LayerStack

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |

## Import

```jsx
import { LayerStack } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-deck/src/SlideInspector.jsx`:

```jsx
<LayerStack
              layers={layers}
              selectedIds={selectedIds}
              containerTypes={[]}
              labelFor={name}
              iconFor={ICON_FOR}
              onSelect={(id) =>
```
