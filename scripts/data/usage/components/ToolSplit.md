# ToolSplit

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-foundry` `used-by/kol-fxr`
- **Real-world usages found:** 15 across 6 files in 2 apps
- **Weighted inbound:** 21★ across 6 edges: 3×4★ · 3×3★
- **Used in:** kol-foundry, kol-fxr
- **Drawn by:** ButtonSplit, DeckScreenChrome, EditorRightRail, RailAct, RailAlignment, RailAppearance, RailDim, RailHeadSplit, RailHeaderActions, RailLayout, RailPaintField, RailPillRight and 7 more, which reach kol-chess, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 3 | `kol-fxr/src/editor/labs/Transport.jsx` |
| 4 | 3 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 2 | `kol-fxr/src/tune/MoveStage.jsx` |
| 3 | 2 | `kol-fxr/src/typelab/TypeScreen.jsx` |

## Import

```jsx
import { ToolSplit } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ToolSplit icon="skip-start" label="To the start" onClick={() => setT(0)} />
```

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<ToolSplit icon="rewind" label="Rewind" onClick={c.rewind} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ToolSplit icon="stop" label="Stop" onClick={() => { setPlaying(false); setT(0) }} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ToolSplit icon="search" label="Search" shortcut="⌘K" onClick={searchTool.onClick} />
```

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<ToolSplit icon="stop" label="Stop" onClick={c.stop} />
```
