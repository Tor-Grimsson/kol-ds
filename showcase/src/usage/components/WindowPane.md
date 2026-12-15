# WindowPane

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr
- **Drawn by:** WindowAssets, WindowColor, WindowFile, WindowHistory, WindowNavigator, WindowOutput, WindowStroke, WindowSwatches

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/tune/LibraryPicker.jsx` |

## Import

```jsx
import { WindowPane } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/tune/LibraryPicker.jsx`:

```jsx
<WindowPane title="Library" name="tune-library" onClose={onClose}>
      <Input size="sm" aria-label="Search the library" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
```
