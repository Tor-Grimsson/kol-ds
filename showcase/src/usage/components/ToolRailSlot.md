# ToolRailSlot

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 19 across 6 files in 1 apps
- **Weighted inbound:** 21★ across 6 edges — 3×4★ · 3×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 6 | `kol-fxr/src/editor/nav/Transport.jsx` |
| 4 | 5 | `kol-fxr/src/editor/labs/Transport.jsx` |
| 4 | 3 | `kol-fxr/src/editor/mobile/screens/ScreenLanding.jsx` |
| 3 | 2 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/frame/ToolRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/tools/ToolDockMonitor.jsx` |

## Import

```jsx
import { ToolRailSlot } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<ToolRailSlot icon="rectangle" label="Slide view" lit={view === 'slide'} onClick={() => setView('slide')} data-view="slide" />
```

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<ToolRailSlot icon="grid-two-by-two" label="Grid view" lit={view === 'grid'} onClick={() => setView('grid')} data-view="grid" />
```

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
