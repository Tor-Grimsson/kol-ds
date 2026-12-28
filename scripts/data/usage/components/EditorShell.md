# EditorShell

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Origin:** `kol-fxr/src/editor/shell/frame/EditorShell.jsx`
- **Real-world usages found:** 15 across 15 files in 3 apps
- **Weighted inbound:** 45★ across 15 edges: 15×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor
- **Drawn by:** DatabaseScreen, DeckScreenChrome, TypeScreenChrome

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-chess/src/screens/Play.jsx` |
| 3 | 1 | `kol-chess/src/screens/Stats.jsx` |
| 3 | 1 | `kol-fxr/src/editor/compose/CanvasArea.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-fxr/src/fx/FxScreen.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/rack/VideoModulo.jsx` |
| 3 | 1 | `kol-fxr/src/morfx/MorfxScreen.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevWriteTop.jsx` |
| 3 | 1 | `kol-monitor/src/field/FieldPage.jsx` |
| … | | _3 more_ |

## Import

```jsx
import { EditorShell } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<EditorShell docked
      left={left}
    >
      <GamePaste chessData={chessData} onLoad={onGame} open={paste} onOpenChange={setPaste} trigger={false} anchor={fileRef} />
```

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<EditorShell docked rulers={showRulers}
      left={(
        <>
        {/* the layer menu on a row and on the canvas (round 4, W1); mounted with the rail so a collapsed rail keeps it */}
        <LayerMenuHost />
```

From `kol-monitor/src/field/FieldPage.jsx`:

```jsx
<EditorShell docked canvasBg="var(--kol-surface-primary)"
      toolbar={<ToolRail tools={tools} />
```

From `kol-chess/src/screens/Play.jsx`:

```jsx
<EditorShell docked left={left}>
        <ChessDeskSet settings={boardSettings} top={top} bottom={bottom} cells={CELLS} cell={tab} onCell={setTab}
          panel={panel}
          actionsEnd={<Button iconOnly="refresh" aria-label="Flip board" onClick={() => setFlip((f) => !f)} />
```

From `kol-chess/src/screens/Stats.jsx`:

```jsx
<EditorShell docked left={left}>
      <PageDocked title="Statistics" data-b-region="stats"
        actions={<FilterRow facets={false} games={games} filter={filter} onChange={setFilter} exportAs="statistics.pgn" />
```
