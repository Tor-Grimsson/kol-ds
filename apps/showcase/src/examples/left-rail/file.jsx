import { useRef, useState } from 'react'
import { LeftRail, Menu } from '@kolkrabbi/kol-component'

export const title = 'An open file'
export const text = 'Pass `file` as RailHeader takes it, and the head has the name with its menu.'
export const height = 320
export const fill = true

const LAYERS = [{ id: 'title', icon: 'font', label: 'Title' }, { id: 'picture', icon: 'image', label: 'Picture' }]

export default function Example() {
  const at = useRef(null)
  const [name, setName] = useState('Harbour')
  const [open, setOpen] = useState(false)
  const [layer, setLayer] = useState('picture')
  return (
    <div className="flex h-[318px]">
      <LeftRail file={{ name, onRename: setName, onMenu: () => setOpen((o) => !o), menuOpen: open, menuRef: at }} place="Files"
        layers={LAYERS.map((l) => ({ ...l, depth: 0, selected: l.id === layer, onClick: () => setLayer(l.id) }))} />
      <Menu aria-label="File menu" anchor={at} open={open} onClose={() => setOpen(false)} onSelect={() => {}} groups={[[{ label: 'Duplicate' }, { label: 'Versions' }], [{ label: 'Export' }]]} />
    </div>
  )
}
