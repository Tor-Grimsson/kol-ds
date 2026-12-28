# ToolRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-monitor`
- **Origin:** `kol-fxr/src/editor/shell/frame/ToolRail.jsx`
- **Real-world usages found:** 11 across 10 files in 3 apps
- **Weighted inbound:** 30★ across 10 edges: 10×3★
- **Used in:** kol-foundry, kol-fxr, kol-monitor
- **Drawn by:** DeckScreenChrome, Transport

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Transport.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/tools/ToolDockEditor.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/tools/ToolDockMonitor.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevWriteTop.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/TypeDock.jsx` |
| 3 | 1 | `kol-monitor/src/field/FieldPage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/CreatePage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-monitor/src/rack/VideoModulo.jsx` |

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

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<ToolRail>
      <ToolSplit icon="dices" label={first.label} variant="action" groups={groups} onSelect={(r) => r.run?.()} onClick={first.run} menuLabel="Roll" placement="top-start" data-labs-dice />
```

From `kol-monitor/src/field/FieldPage.jsx`:

```jsx
<ToolRail tools={tools} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ToolRail orientation="horizontal" value={edTool} onChange={setEdTool}
        tools={[...ED_TOOLS, { id: 'undo', icon: 'undo', label: 'Undo', kbd: '⌘Z', onClick: edUndo }, { id: 'redo', icon: 'redo', label: 'Redo', kbd: '⇧⌘Z', onClick: edRedo }, { id: 'fit', icon: 'maximize', label: 'Fit', onClick: () => setEdFit((k) => k + 1) }]}
        search={{ onPress: () => { setQuery(''); setOverlay('search') }, kbd: '⌘K', pressed: overlay === 'search' }} />
```

From `kol-fxr/src/editor/shell/tools/ToolDockMonitor.jsx`:

```jsx
<ToolRail>
      {tools.map((t, i) => (t.divider
        ? <span key={`d${i}`} className="h-6 w-px shrink-0 bg-ui-line" />
```
