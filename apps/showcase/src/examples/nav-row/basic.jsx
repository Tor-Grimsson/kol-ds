import { useState } from 'react'
import { NavRow } from '@kolkrabbi/kol-component'

const PLACES = [
  { id: 'recent', icon: 'clock', label: 'Recent' },
  { id: 'all', icon: 'folder', label: 'All files', count: 128 },
  { id: 'shared', icon: 'share', label: 'Shared', count: 12 },
  { id: 'trash', icon: 'trash', label: 'Trash', count: 3 },
]

export default function NavRowBasic() {
  const [at, setAt] = useState('all')
  return (
    <nav className="flex w-56 flex-col gap-px">
      {PLACES.map((p) => <NavRow key={p.id} size="md" icon={p.icon} label={p.label} count={p.count} selected={at === p.id} onClick={() => setAt(p.id)} />)}
    </nav>
  )
}
