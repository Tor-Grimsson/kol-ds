import { useState } from 'react'
import { NavGroup, NavRow } from '@kolkrabbi/kol-component'

const GROUPS = [
  { id: 'start', icon: 'play', label: 'Getting started', pages: ['Install', 'Your first page'] },
  { id: 'write', icon: 'file-text', label: 'Writing', pages: ['Text', 'Tables', 'Code'] },
]

export default function Example() {
  const [at, setAt] = useState('Install')
  return (
    <nav className="flex w-56 flex-col">
      {GROUPS.map((g) => (
        <NavGroup key={g.id} icon={g.icon} label={g.label} count={g.pages.length} defaultOpen={g.id === 'start'}>
          {g.pages.map((page) => <NavRow key={page} label={page} selected={at === page} onClick={() => setAt(page)} />)}
        </NavGroup>
      ))}
    </nav>
  )
}
