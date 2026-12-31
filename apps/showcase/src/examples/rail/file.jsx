import { useRef, useState } from 'react'
import { Button, Menu, RailHeader } from '@kolkrabbi/kol-component'

export const title = 'An open file'
export const text = 'The name of the file with its menu, and under it when it was saved.'

export default function Example() {
  const at = useRef(null)
  const [name, setName] = useState('Untitled poster')
  const [open, setOpen] = useState(false)
  return (
    <div className="w-60">
      <RailHeader file={{ name, onRename: setName, onMenu: () => setOpen((o) => !o), menuOpen: open, menuRef: at, savedAgo: '2 min ago' }}
        actions={<Button iconOnly="panel-left" aria-label="Hide the rail" />} />
      <Menu aria-label="File menu" anchor={at} open={open} onClose={() => setOpen(false)} onSelect={() => {}} groups={[[{ label: 'Duplicate' }, { label: 'Versions' }], [{ label: 'Export' }]]} />
    </div>
  )
}
