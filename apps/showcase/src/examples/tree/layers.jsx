import { useState } from 'react'
import { LayerStack } from '@kolkrabbi/kol-component'

export const title = 'Layers'
export const text = 'LayerStack is Tree with LayerRow: add, pick, hide, lock, rename, and drag a row to reorder it. Shift and click picks more than one, and two or more can be grouped.'
export const height = 384

const SEED = [
  { id: 'bg', type: 'background', name: 'Background', visible: true, locked: true },
  { id: 'g1', type: 'group', name: 'Cover', visible: true, children: [
    { id: 'p1', type: 'photo', name: 'Portrait', visible: true },
    { id: 's1', type: 'shape', name: 'Frame', visible: true },
  ] },
  { id: 't1', type: 'text', name: 'Headline', visible: true },
  { id: 'l1', type: 'loop', name: 'Orbit', visible: false },
]

const pluck = (tree, id) => {
  let hit = null
  const walk = (list) => list.flatMap((l) => (l.id === id ? ((hit = l), []) : [l.children ? { ...l, children: walk(l.children) } : l]))
  return [walk(tree), hit]
}
const insert = (tree, parentId, index, layer) => {
  if (parentId == null) return [...tree.slice(0, index), layer, ...tree.slice(index)]
  return tree.map((l) => (l.id === parentId ? { ...l, children: [...l.children.slice(0, index), layer, ...l.children.slice(index)] }
    : l.children ? { ...l, children: insert(l.children, parentId, index, layer) } : l))
}
const patch = (tree, id, fn) => tree.map((l) => (l.id === id ? fn(l) : l.children ? { ...l, children: patch(l.children, id, fn) } : l))
const TYPES = [{ id: 'photo', label: 'Photo' }, { id: 'shape', label: 'Shape' }, { id: 'text', label: 'Text' }]
const SHAPES = { typeId: 'shape', kinds: [{ id: 'rect', label: 'Rectangle', icon: 'square', extras: { name: 'Rectangle' } }, { id: 'ellipse', label: 'Ellipse', icon: 'circle', extras: { name: 'Ellipse' } }] }

export default function TreeLayers() {
  const [layers, setLayers] = useState(SEED)
  const [picked, setPicked] = useState(['t1'])
  return (
    <div className="flex w-72 flex-col">
      <LayerStack
        types={TYPES}
        nested={SHAPES}
        onAdd={(type, extras) => setLayers((t) => [...t, { id: `${type}-${Date.now()}`, type, name: TYPES.find((x) => x.id === type).label, visible: true, ...extras }])}
        layers={layers}
        selectedIds={picked}
        onSelect={(id) => setPicked([id])}
        onToggleSelect={(id) => setPicked((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))}
        onSelectCanvas={() => setPicked(['canvas'])}
        onToggleVisible={(id) => setLayers((t) => patch(t, id, (l) => ({ ...l, visible: !l.visible })))}
        onToggleLocked={(id) => setLayers((t) => patch(t, id, (l) => ({ ...l, locked: !l.locked })))}
        onRename={(id, name) => setLayers((t) => patch(t, id, (l) => ({ ...l, name })))}
        onReorder={(id, parentId, index) => setLayers((t) => { const [rest, layer] = pluck(t, id); return layer ? insert(rest, parentId, index, layer) : t })}
        onGroup={(ids) => setLayers((t) => {
          let rest = t
          const kids = []
          for (const id of ids) { const [r, l] = pluck(rest, id); rest = r; if (l) kids.push(l) }
          return [...rest, { id: `g-${Date.now()}`, type: 'group', name: 'Group', visible: true, children: kids }]
        })}
      />
    </div>
  )
}
