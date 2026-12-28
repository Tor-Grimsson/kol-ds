# WindowColorModes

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
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowColorModes.jsx` |
| 3 | 1 | `kol-fxr/src/fx/ColorModesFx.jsx` |

## Import

```jsx
import { WindowColorModes } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/windows/WindowColorModes.jsx`:

```jsx
<WindowColorModes onClose={() => setOpen(false)} />
```

From `kol-fxr/src/fx/ColorModesFx.jsx`:

```jsx
<WindowColorModes onClose={onClose} engine={engineFor(e, setEffect, sel, library, addItem)} picker={PopoverSolid} />
```
