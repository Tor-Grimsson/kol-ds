# KbdKeys

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/frame/ToolRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowShortcuts.jsx` |

## Import

```jsx
import { KbdKeys } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/frame/ToolRail.jsx`:

```jsx
<KbdKeys variant="kolbox" size="sm" keys={kbd} className="ml-2" />
```

From `kol-fxr/src/editor/shell/windows/WindowShortcuts.jsx`:

```jsx
<KbdKeys variant="kolbox" keys={s.keys} size="md" />
```
