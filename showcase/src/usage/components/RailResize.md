# RailResize

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 10 across 5 files in 1 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-fxr
- **Drawn by:** TypeScreenChrome

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 2 | `kol-fxr/src/tune/TunerScreen.jsx` |

## Import

```jsx
import { RailResize } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<RailResize token="kol-kolbox-rail-left" side="left">{rail}</RailResize>}
      wrapRight={(rail) => <RailResize token="kol-kolbox-rail-right" side="right">{rail}</RailResize>}>
      <MainMenu menus={menus} />
```

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<RailResize token="kol-kolbox-rail-right" side="right">{rail}</RailResize>}>
      <MainMenu menus={menus} />
```

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<RailResize token="kol-kolbox-rail-left" side="left">{leftRail()}</RailResize>}
        </>
```

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<RailResize token="kol-kolbox-rail-right" side="right">
          <RailTop.Provider value={<RightRailTop zoom play onPreview={openOutputWindow} onExport={() => onWindow('export')} />
```

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<RailResize token="kol-kolbox-rail-right" side="right">
        <RailTop.Provider value={<RightRailTop onPreview={labsAction('preview')} onExport={labsAction('export')} />
```
