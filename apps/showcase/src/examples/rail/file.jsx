import { useRef, useState } from 'react'
import { Button, Menu, RailHeader } from '@kolkrabbi/kol-component'

export const title = 'An open file'
export const text = 'The name of the file with its menu. Under it, the folder it is in as a chip that is pressed, or when it was saved.'

export default function Example() {
  const at = useRef(null)
  const [name, setName] = useState('Untitled poster')
  const [open, setOpen] = useState(false)
  const [placed, setPlaced] = useState(true)
  return (
    <div className="w-60">
      <RailHeader file={{ name, onRename: setName, onMenu: () => setOpen((o) => !o), menuOpen: open, menuRef: at, savedAgo: '2 min ago', place: placed ? 'Drafts' : undefined, onPlace: () => setPlaced(false) }}
        actions={<Button iconOnly="panel-left" aria-label="Hide the rail" />} />
      <Menu aria-label="File menu" anchor={at} open={open} onClose={() => setOpen(false)} onSelect={() => {}} groups={[[{ label: 'Duplicate' }, { label: 'Versions' }], [{ label: 'Export' }]]} />
    </div>
  )
}
