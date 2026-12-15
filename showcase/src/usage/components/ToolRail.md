# ToolRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-foundry` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/shell/frame/ToolRail.jsx`
- **Real-world usages found:** 6 across 5 files in 2 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-foundry, kol-fxr
- **Drawn by:** AppFloatNav, DeckScreenChrome, which reach kol-atlas, kol-branding, kol-chess, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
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

From `kol-fxr/src/editor/shell/tools/ToolDockMonitor.jsx`:

```jsx
<ToolRail variant="dock">
      {tools.map((t, i) => (t.divider
        ? <span key={`d${i}`} className="h-6 w-px shrink-0 bg-ui-line" />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ToolRail orientation="horizontal" value={edTool} onChange={setEdTool}
        tools={[...ED_TOOLS, { id: 'undo', icon: 'undo', label: 'Undo', kbd: '⌘Z', onClick: edUndo }, { id: 'redo', icon: 'redo', label: 'Redo', kbd: '⇧⌘Z', onClick: edRedo }, { id: 'fit', icon: 'maximize', label: 'Fit', onClick: () => setEdFit((k) => k + 1) }]}
        search={{ onPress: () => { setQuery(''); setOverlay('search') }, kbd: '⌘K', pressed: overlay === 'search' }} />
```

From `kol-fxr/src/editor/shell/tools/ToolDockEditor.jsx`:

```jsx
<ToolRail variant="dock" tools={[...tools, ...actions]} value={current} onChange={setTool} onVariants={(t, el) => setVariants({ t, el })} variantsOpen={variants?.t.id} />
```

From `kol-fxr/src/pages/DevWriteTop.jsx`:

```jsx
<ToolRail variant="dock"><div className="flex items-center gap-2"><Tools />
```
