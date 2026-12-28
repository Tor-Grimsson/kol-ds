# RailPill

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr
- **Drawn by:** DatabaseScreen, which reach kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/pages/Editor.jsx` |

## Import

```jsx
import { RailPill } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<RailPill name={currentPresetName || 'Untitled'} onExpand={toggleMinimize} markRef={pillMark} onMark={() => setPillMenu((o) => !o)}>
            {leftRail({ pages: chrome.floats.pages, layers: chrome.floats.layers })}
          </RailPill>
          {/* the right rail whole, as one floating card (MinimizedUI-fxr) */}
          <RailPillRight>
            <RailTop.Provider value={<RightRailTop zoom play onPreview={openOutputWindow} onExport={() => onWindow('export')} />
```

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<RailPill name={currentPresetName || 'Untitled'} onExpand={toggleLeftRail} />
```
