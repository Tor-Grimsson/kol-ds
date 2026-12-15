# RailTop

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 5 across 5 files in 1 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/TypeScreen.jsx` |

## Import

```jsx
import { RailTop } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<RailTop.Provider value={<RightRailTop row={row} preview="Present" onPreview={() => setPresentAt(active)} onExport={(e) => setExportAt(e.currentTarget)} />
```

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<RailTop.Provider value={<RightRailTop zoom play onPreview={openOutputWindow} onExport={() => onWindow('export')} />
```

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<RailTop.Provider value={<RightRailTop onPreview={labsAction('preview')} onExport={labsAction('export')} />
```

From `kol-fxr/src/typelab/TypeScreen.jsx`:

```jsx
<RailTop.Provider value={<RightRailTop onPreview={preview} onExport={exportSvg} />
```
