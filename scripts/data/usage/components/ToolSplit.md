# ToolSplit

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 13 across 6 files in 1 apps
- **Weighted inbound:** 20★ across 6 edges: 2×4★ · 4×3★
- **Used in:** kol-fxr
- **Drawn by:** ButtonSplit, DeckScreenChrome, EditorRightRail, RailAct, RailAlignment, RailAppearance, RailDim, RailHeadSplit, RailHeaderActions, RailLayout, RailPaintField, RailPillRight and 8 more, which reach kol-chess, kol-foundry, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/labs/Transport.jsx` |
| 4 | 3 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Editor.jsx` |
| 3 | 2 | `kol-fxr/src/tune/MoveStage.jsx` |
| 3 | 2 | `kol-fxr/src/typelab/TypeScreen.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/tools/ToolDockMonitor.jsx` |

## Import

```jsx
import { ToolSplit } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<ToolSplit icon="rewind" label="Rewind" onClick={c.rewind} />
```

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<ToolSplit icon="stop" label="Stop" onClick={c.stop} />
```

From `kol-fxr/src/editor/labs/Transport.jsx`:

```jsx
<ToolSplit icon="dices" label={first.label} variant="action" groups={groups} onSelect={(r) => r.run?.()} onClick={first.run} menuLabel="Roll" placement="top-start" data-labs-dice />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<ToolSplit icon="panel-bottom" label="Timeline" onClick={onTimeline} />
```

From `kol-fxr/src/editor/shell/tools/ToolDockMonitor.jsx`:

```jsx
<ToolSplit key={t.id} icon={t.icon} label={t.label} shortcut={t.kbd} lit={!!t.lit} onClick={t.onClick} />
```
