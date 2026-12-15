import { useState } from 'react'
import { RailNav } from '@kolkrabbi/kol-component'

export const stage = 'hug'

const ITEMS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'files', label: 'Files', icon: 'folder' },
  { id: 'search', label: 'Search', icon: 'search' },
  { id: 'settings', label: 'Settings', icon: 'gear' },
]

export default function RailNavPreview() {
  const [view, setView] = useState('files')
  return (
    <div className="flex h-64 bg-surface-secondary">
      <RailNav items={ITEMS} value={view} onChange={setView} />
    </div>
  )
}
