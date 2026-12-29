# ToolSplit

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 12 across 5 files in 1 apps
- **Weighted inbound:** 17★ across 5 edges: 2×4★ · 3×3★
- **Used in:** kol-fxr
- **Drawn by:** ButtonSplit, DeckScreenChrome, EditorRightRail, RailAct, RailAlignment, RailAppearance, RailDim, RailHeadSplit, RailHeaderActions, RailLayout, RailPaintField, RailPillRight and 7 more, which reach kol-chess, kol-foundry, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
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

From `kol-fxr/src/tune/MoveStage.jsx`:

```jsx
<ToolSplit icon="rewind" label="To the start" onClick={() => { at.current = 0; if (t != null) setT(0); draw() }} />
```
