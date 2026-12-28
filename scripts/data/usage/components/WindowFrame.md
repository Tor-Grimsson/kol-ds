# WindowFrame

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr
- **Drawn by:** MotionWindow, WindowColorModes, WindowExport, WindowExportFrame, WindowGenerator

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/export/WindowClip.jsx` |

## Import

```jsx
import { WindowFrame } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/export/WindowClip.jsx`:

```jsx
<WindowFrame movable="clip-export" onClose={onClose} title="Export" kind={`${seconds} s`} dataWindow="clip-export" bodyKey="clip-export"
      aside={(
        <div className="flex flex-col">
          <h3 className="kol-ui-section pb-4 text-surface-on-primary">First frame</h3>
          <img src={still} alt={`The first frame of ${name}`} data-clip-preview className="block w-full rounded-[var(--kol-radius-4)] outline outline-1 outline-ui-line" />
```
