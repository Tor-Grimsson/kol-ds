# LayerRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr
- **Drawn by:** LayerStack, which reach kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/layers/LayersList.jsx` |

## Import

```jsx
import { LayerRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/layers/LayersList.jsx`:

```jsx
<LayerRow
        key={l.id}
        layer={l}
        depth={depth}
        iconFor={iconFor}
        pick={pick}
        selected={selectedIds.includes(l.id)}
        tinted={lit}
        open={kids ? !shut.has(l.id) : undefined}
        onToggle={kids ? () => toggle(l.id) : undefined}
        drag={drag}
        drop={target === l.id ? position : null}
      />
```
