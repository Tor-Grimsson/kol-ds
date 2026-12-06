# EditorShell

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Real-world usages found:** 8 across 8 files in 1 apps
- **Weighted inbound:** 24★ across 8 edges — 8×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/rack/VideoModulo.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevWriteTop.jsx` |
| 3 | 1 | `kol-fxr/src/tune/TunerScreen.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/TypeScreen.jsx` |
| 3 | 1 | `kol-fxr/src/writer/Writer.jsx` |

## Import

```jsx
import { EditorShell } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<EditorShell variant="kolbox"
      left={(
        <>
        {/* the layer menu on a row and on the canvas (round 4, W1); mounted with the rail so a collapsed rail keeps it */}
        <LayerMenuHost />
```

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<EditorShell variant="kolbox"
      toolbar={<LabsTransport railsHidden={railsHidden} onRails={() => setRailsHidden((v) => !v)} />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<EditorShell variant="kolbox"
      canvasFooter={timelineOn && <MorphTimeline morph={morph} onClose={() => setTimelineOn(false)} />
```

From `kol-fxr/src/monitor/rack/VideoModulo.jsx`:

```jsx
<EditorShell variant="kolbox"
      toolbar={<ToolDockMonitor tools={tools} />
```

From `kol-fxr/src/tune/TunerScreen.jsx`:

```jsx
<EditorShell
        left={left && (
          <RailResize token="kol-kolbox-rail-left" side="left">
            <Rail side="left" aria-label="Form" header={header}>
              {s && (tab === 'generate'
                /* Generate: the 24 rolls to pick from (the panel's own section, moved to this rail) */
                ? <SystemRolls values={s.gen} onPick={(n) => store.set((t) => ({ gen: systemWrite(t.gen, 'random', n) }))} />
```
