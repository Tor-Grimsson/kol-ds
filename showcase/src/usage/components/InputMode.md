# InputMode

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/properties/parts.jsx` |

## Import

```jsx
import { InputMode } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/properties/parts.jsx`:

```jsx
<InputMode variant="kolbox" prefix={lead} value={value} className="w-full" hug
    modes={sizing.modes} mode={sizing.mode} modeTag={sizing.mode !== 'fixed'} onModeChange={sizing.onMode}
    onCommit={(text) => { const n = num(text); if (n != null) onCommit?.(n) }} {...rest} />
```
