# TreeRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr`
- **Real-world usages found:** 6 across 6 files in 2 apps
- **Weighted inbound:** 18★ across 6 edges: 6×3★
- **Used in:** kol-chess, kol-fxr
- **Drawn by:** CommandOverlay, FileRow, LayerRow, LeftRail, RailFind, RailPill, Tree, which reach kol-branding, kol-foundry, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/play/NewGame.jsx` |
| 3 | 1 | `kol-chess/src/screens/BoardRails.jsx` |
| 3 | 1 | `kol-chess/src/screens/Stats.jsx` |
| 3 | 1 | `kol-fxr/src/deck/RailDeckInserts.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/RailInserts.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/LayersPanel.jsx` |

## Import

```jsx
import { TreeRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/deck/RailDeckInserts.jsx`:

```jsx
<TreeRow list key={r.id} icon={r.icon} label={r.label} onClick={() => onPlace(r)} data-insert={r.id}
                draggable onDragStart={(e) => { e.dataTransfer.setData('application/x-deck-insert', r.id); e.dataTransfer.effectAllowed = 'copy' }}
                className="h-6! [--kol-tree-row-title-weight:var(--kol-ui-list-row-weight)]" />
```

From `kol-chess/src/play/NewGame.jsx`:

```jsx
<TreeRow list key={o.key} style={{ paddingLeft: 8 }} label={o.label} active={o.key === draft.opponentKey} onClick={() => choose(o.key)} />
```

From `kol-fxr/src/typelab/LayersPanel.jsx`:

```jsx
<TreeRow list label={l.name} active={l.active}
                className="[--kol-tree-row-title-weight:var(--kol-ui-list-row-weight)]"
                leading={<Toggle variant="plain" size="2xs" icon={shown ? 'eye-on' : 'eye-off'} iconOn="eye-on" label={shown ? `Hide ${l.name}` : `Show ${l.name}`} pressed={shown}
                  onChange={() => (l.active ? toggleHidden(ch) : ops.ghost(l.id))} data-layer-eye={l.name} />
```

From `kol-chess/src/screens/BoardRails.jsx`:

```jsx
<TreeRow list key={g.id} label={g.opponent?.username ? `vs ${g.opponent.username}` : titleOf(g)} trailing={RESULT_LABEL[g.playerResult] ?? g.playerResult} onClick={() => onLoad(g)} data-same-opening-game={g.id} />
```

From `kol-chess/src/screens/Stats.jsx`:

```jsx
<TreeRow list key={id} label={label} onClick={() => go(id)} />
```
