# TreeRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-fxr
- **Drawn by:** CommandOverlay, LayerRow, LeftRail, RailFind, RailPill, RailSchema, Rich, which reach kol-atlas, kol-branding, kol-foundry, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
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

From `kol-fxr/src/typelab/LayersPanel.jsx`:

```jsx
<TreeRow list label={l.name} active={l.active}
                className="[--kol-tree-row-title-weight:var(--kol-ui-list-row-weight)]"
                leading={<IconToggle size="2xs" icon={shown ? 'eye-on' : 'eye-off'} label={shown ? `Hide ${l.name}` : `Show ${l.name}`} pressed={shown}
                  onClick={() => (l.active ? toggleHidden(ch) : ops.ghost(l.id))} data-layer-eye={l.name} />
```

From `kol-fxr/src/editor/ui/RailInserts.jsx`:

```jsx
<TreeRow list key={r.id} icon={r.icon} label={r.label} onClick={r.run} data-insert={r.id} className="h-6! [--kol-tree-row-title-weight:var(--kol-ui-list-row-weight)]" />
```
