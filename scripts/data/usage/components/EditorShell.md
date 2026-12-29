# EditorShell

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-monitor`
- **Origin:** `kol-fxr/src/editor/shell/frame/EditorShell.jsx`
- **Real-world usages found:** 11 across 11 files in 4 apps
- **Weighted inbound:** 33★ across 11 edges: 11×3★
- **Used in:** kol-chess, kol-foundry, kol-fxr, kol-monitor
- **Drawn by:** DatabaseScreen, DeckScreenChrome, TypeScreenChrome

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-chess/src/screens/Play.jsx` |
| 3 | 1 | `kol-chess/src/screens/Stats.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/compose/CanvasArea.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-fxr/src/fx/FxScreen.jsx` |
| 3 | 1 | `kol-fxr/src/morfx/MorfxScreen.jsx` |
| 3 | 1 | `kol-monitor/src/chassis/WorkScreen.jsx` |

## Import

```jsx
import { EditorShell } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<EditorShell docked
      left={left}
      right={<AnalysisRail reviewing={reviewing} onReview={() => setReviewing(true)} onHide={() => showRight(false)} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<EditorShell docked left={left} right={right} toolbar={ui.folded || inMotion || view === 'code' ? undefined : inEditor ? edTools : tools} {...(typing && { railKeys: false })}>
          {content}
          {ui.folded && <RailPill name={project.name} onExpand={foldShell} />
```

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<EditorShell docked rulers={showRulers}
      left={(
        <>
        {/* the layer menu on a row and on the canvas (round 4, W1); mounted with the rail so a collapsed rail keeps it */}
        <LayerMenuHost />
```

From `kol-monitor/src/chassis/WorkScreen.jsx`:

```jsx
<EditorShell docked canvasBg="var(--kol-surface-primary)" toolbar={<ToolRail tools={tools} />
```

From `kol-chess/src/screens/Play.jsx`:

```jsx
<EditorShell docked left={left}>
        <ChessDeskSet settings={boardSettings} top={top} bottom={bottom} cells={CELLS} cell={tab} onCell={setTab}
          panel={panel}
          actions={<Button iconOnly="grid" aria-label="Analysis" onClick={toBoard} />
```
