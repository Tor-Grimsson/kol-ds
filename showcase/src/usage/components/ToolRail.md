# ToolRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Real-world usages found:** 8 across 7 files in 2 apps
- **Weighted inbound:** 21★ across 7 edges — 7×3★
- **Used in:** kol-foundry, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 1 | `kol-fxr/src/editor/nav/Transport.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/tools/ToolDockEditor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/tools/ToolDockMonitor.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevWriteTop.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/TypeDock.jsx` |

## Import

```jsx
import { ToolRail } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ToolRail orientation="horizontal" value={tool} onChange={pickTool}
          tools={[...TOOLS, { id: 'layers', icon: layersOpen ? 'eye-off' : 'eye-on', label: 'Layers', onClick: () => setLayersOpen((o) => !o) }]}
          search={{ onPress: () => { setQuery(''); setOverlay('search') }, kbd: '⌘K', pressed: overlay === 'search' }} />
```

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<ToolRail variant="kolbox" tools={TOOLS} value={tool} onChange={(id) => { setTool(id); setView('slide') }}
      end={<>
        <ToolRailSlot icon="rectangle" label="Slide view" lit={view === 'slide'} onClick={() => setView('slide')} data-view="slide" />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ToolRail orientation="horizontal" value={edTool} onChange={setEdTool}
        tools={[...ED_TOOLS, { id: 'undo', icon: 'undo', label: 'Undo', kbd: '⌘Z', onClick: edUndo }, { id: 'redo', icon: 'redo', label: 'Redo', kbd: '⇧⌘Z', onClick: edRedo }, { id: 'fit', icon: 'maximize', label: 'Fit', onClick: () => setEdFit((k) => k + 1) }]}
        search={{ onPress: () => { setQuery(''); setOverlay('search') }, kbd: '⌘K', pressed: overlay === 'search' }} />
```

From `kol-fxr/src/editor/nav/Transport.jsx`:

```jsx
<ToolRail
      variant="kolbox"
      className={className}
      end={
        <>
          <ToolRailSlot icon="repeat" label="Loop" lit={loop} onClick={() => onLoop?.(!loop)} />
```

From `kol-fxr/src/editor/shell/tools/ToolDockMonitor.jsx`:

```jsx
<ToolRail variant="kolbox">
      {tools.map((t, i) => (t.divider
        ? <span key={`d${i}`} className="h-6 w-px shrink-0 bg-border" />
```
