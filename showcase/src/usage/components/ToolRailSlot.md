# ToolRailSlot

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/shell/frame/ToolRail.jsx#L25`
- **Real-world usages found:** 6 across 2 files in 1 apps
- **Weighted inbound:** 7★ across 2 edges — 1×4★ · 1×3★
- **Used in:** kol-fxr
- **Drawn by:** AppFloatNav, DeckScreenChrome, ScreenLanding, ToolRail, which reach kol-atlas, kol-branding, kol-chess, kol-foundry, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-fxr/src/editor/labs/Transport.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/tools/ToolDockMonitor.jsx` |

## Import

```jsx
import { ToolRailSlot } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<ToolRailSlot icon="undo" label="Undo" kbd="⌘Z" disabled={!canUndo} className="disabled:opacity-50" onClick={labsAction('undo')} />
```

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<ToolRailSlot icon="redo" label="Redo" kbd="⇧⌘Z" disabled={!canRedo} className="disabled:opacity-50" onClick={labsAction('redo')} />
```

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<ToolRailSlot icon="download" label="Output" onClick={labsAction('output')} />
```

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<ToolRailSlot icon="file" label="File" onClick={labsAction('file')} />
```

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<ToolRailSlot icon={railsHidden ? 'sidebar-expand' : 'sidebar-collapse'} label={railsHidden ? 'Expand navigation' : 'Collapse navigation'} kbd="⇧\" onClick={onRails} />
```
