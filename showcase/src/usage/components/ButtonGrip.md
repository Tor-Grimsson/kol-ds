# ButtonGrip

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/labs/Parts.jsx` |

## Import

```jsx
import { ButtonGrip } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Parts.jsx`:

```jsx
<ButtonGrip label={`Reorder step ${index + 1}`} onMove={(d) => onMove(index, index + d)}
            onPointerDown={(e) => { const row = e.currentTarget.closest('[data-step-row]'); startDrag(e, index, row.parentElement.querySelectorAll(':scope > [data-step-row]')) }} />
```
