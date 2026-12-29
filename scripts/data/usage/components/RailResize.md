# RailResize

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr`
- **Real-world usages found:** 16 across 10 files in 2 apps
- **Weighted inbound:** 30★ across 10 edges: 10×3★
- **Used in:** kol-chess, kol-fxr
- **Drawn by:** DatabaseScreen, TypeScreenChrome

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 2 | `kol-fxr/src/fx/FxScreen.jsx` |
| 3 | 2 | `kol-fxr/src/morfx/MorfxScreen.jsx` |
| 3 | 1 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-chess/src/screens/BoardRails.jsx` |
| 3 | 1 | `kol-chess/src/screens/Play.jsx` |
| 3 | 1 | `kol-chess/src/screens/Stats.jsx` |

## Import

```jsx
import { RailResize } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/BoardRails.jsx`:

```jsx
<RailResize token="kol-kolbox-rail-right" side="right">
      <Rail mode="docked" side="right" aria-label="Analysis"
        header={<RailHeader docked title="Analysis" actions={<Tooltip label="Hide the right rail" shortcut="]" triggerClassName="inline-flex"><Button iconOnly="panel-right" aria-label="Hide the right rail" onClick={onHide} iconSize={16} />
```

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<RailResize token="kol-kolbox-rail-left" side="left">{rail}</RailResize>}
      wrapRight={(rail) => <RailResize token="kol-kolbox-rail-right" side="right">{rail}</RailResize>}>
      <MainMenu menus={menus} />
```

From `kol-chess/src/screens/Play.jsx`:

```jsx
<RailResize token="kol-kolbox-rail-left" side="left">
      <LeftRail variant="editor"
        collapsed={collapsed}
        onCollapse={() => setCollapsed(true)}
        file={<span className="truncate">{inGame ? opponent.label : 'Play'}</span>}
        place={inGame ? (control.base !== null ? control.id : 'Unlimited') : 'Pick an opponent'}
        sections={[]}
      />
```

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<RailResize token="kol-kolbox-rail-right" side="right">{rail}</RailResize>}>
      <MainMenu menus={menus} />
```

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<RailResize token="kol-kolbox-rail-right" side="right">
          <RailTop.Provider value={<RightRailTop zoom play onPreview={openOutputWindow} onExport={() => onWindow('export')} />
```
