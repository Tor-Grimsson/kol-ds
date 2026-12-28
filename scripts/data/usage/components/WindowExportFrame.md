# WindowExportFrame

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/lyr/LyrExport.jsx` |

## Import

```jsx
import { WindowExportFrame } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/lyr/LyrExport.jsx`:

```jsx
<WindowExportFrame form={svgs ? { d: svgs.filled } : null} name={currentPresetName || 'Untitled'} frame={frame} tweaks={tweaks} onClose={onClose} />
```
