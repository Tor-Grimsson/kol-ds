import { useState } from 'react'
import { LayerRow } from '@kolkrabbi/kol-component'

export const title = 'LayerRow'
export const text = 'One layer on its own, for a list whose drag and data are yours. The eye and lock show on hover; double click a name to rename it.'

const SEED = [
  { id: 'cover', name: 'Cover', icon: 'folder-solid', depth: 0, parent: true, visible: true, locked: false },
  { id: 'portrait', name: 'Portrait', icon: 'image', depth: 1, visible: true, locked: false },
  { id: 'frame', name: '', placeholder: 'Shape', icon: 'square', depth: 1, visible: true, locked: false },
  { id: 'glow', name: 'Soft glow', icon: 'drop-circle', depth: 0, visible: false, locked: false },
  { id: 'bg', name: 'Background', icon: 'layers', depth: 0, visible: true, locked: true },
]

export default function TreeLayerRow() {
  const [layers, setLayers] = useState(SEED)
  const [picked, setPicked] = useState('cover')
  const [open, setOpen] = useState(true)
  const flip = (id, key) => setLayers((ls) => ls.map((l) => (l.id === id ? { ...l, [key]: !l[key] } : l)))
  return (
    <div className="flex w-64 flex-col gap-2">
      {layers.filter((l) => open || l.depth === 0).map((l) => (
        <LayerRow key={l.id} icon={l.icon} name={l.name} placeholder={l.placeholder} depth={l.depth}
          selected={picked === l.id} onClick={() => setPicked(l.id)} tinted={l.depth > 0 && picked === 'cover'}
          expanded={l.parent ? open : undefined} onToggle={l.parent ? () => setOpen((o) => !o) : undefined}
          onRename={(name) => setLayers((ls) => ls.map((x) => (x.id === l.id ? { ...x, name } : x)))}
          visible={l.visible} onToggleVisible={() => flip(l.id, 'visible')} locked={l.locked} onToggleLock={() => flip(l.id, 'locked')} />
      ))}
    </div>
  )
}
