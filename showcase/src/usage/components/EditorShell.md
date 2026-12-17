# EditorShell

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/shell/frame/EditorShell.jsx`
- **Real-world usages found:** 6 across 6 files in 1 apps
- **Weighted inbound:** 18★ across 6 edges — 6×3★
- **Used in:** kol-fxr
- **Drawn by:** DeckScreenChrome, TunerScreenChrome, TypeScreenChrome

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/compose/CanvasArea.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/rack/VideoModulo.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevWriteTop.jsx` |

## Import

```jsx
import { EditorShell } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<EditorShell docked rulers={showRulers}
      left={(
        <>
        {/* the layer menu on a row and on the canvas (round 4, W1); mounted with the rail so a collapsed rail keeps it */}
        <LayerMenuHost />
```

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<EditorShell docked
      toolbar={<LabsTransport railsHidden={railsHidden} onRails={() => setRailsHidden((v) => !v)} />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<EditorShell docked
      canvasFooter={timelineOn && <MorphTimeline morph={morph} onClose={() => setTimelineOn(false)} />
```

From `kol-fxr/src/monitor/rack/VideoModulo.jsx`:

```jsx
<EditorShell docked
      toolbar={<ToolDockMonitor tools={tools} />
```

From `kol-fxr/src/pages/DevWriteTop.jsx`:

```jsx
<EditorShell docked left={left} right={right} toolbar={c && <ToolRail variant="dock"><div className="flex items-center gap-2"><Tools />
```
