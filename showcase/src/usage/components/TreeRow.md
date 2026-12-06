# TreeRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 10 across 7 files in 1 apps
- **Weighted inbound:** 22★ across 7 edges — 1×4★ · 6×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/ui/LeftRail.jsx` |
| 3 | 2 | `kol-fxr/src/writer/Rich.jsx` |
| 3 | 1 | `kol-fxr/src/deck/RailDeckInserts.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/Find.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/RailInserts.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/LayersPanel.jsx` |
| 3 | 1 | `kol-fxr/src/writer/EditorChrome.jsx` |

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

From `kol-fxr/src/writer/Rich.jsx`:

```jsx
<TreeRow list key={s} size="sm" active={s === v} onClick={() => setV(s)} className="w-full"
              label={<span style={{ fontFamily: `"${f}"`, fontWeight: parseInt(s, 10), fontStyle: s.endsWith('i') ? 'italic' : 'normal' }}>{styleName(s)}</span>} />
```

From `kol-fxr/src/editor/ui/Find.jsx`:

```jsx
<TreeRow list key={p.id} tree label={p.name} count={rows.length} expanded={open(p.id)} onClick={() => toggle(p.id)} onToggle={() => toggle(p.id)} data-find-page />
```

From `kol-fxr/src/editor/ui/LeftRail.jsx`:

```jsx
<TreeRow list key={l.id} tree icon={l.icon} label={l.label} depth={l.depth} expanded={l.open} active={l.selected} onClick={l.onClick} />
```
