import { useState } from 'react'
import { HomeRail } from '@kolkrabbi/kol-component'

export const height = 480
export const fill = true

const PLACES = [{ id: 'recents', icon: 'clock', label: 'Recents', count: 2 }, { id: 'files', icon: 'folder', label: 'Files', count: 4 }, { id: 'trash', icon: 'trash', label: 'Trash' }]

export default function Example() {
  const [query, setQuery] = useState('')
  const [at, setAt] = useState('files')
  return (
    <div className="flex h-[478px]">
      <HomeRail title="Home" query={query} onQueryChange={setQuery} account={{ name: 'Ada Berg', initial: 'A' }}
        items={PLACES.map((p) => ({ ...p, selected: p.id === at, onClick: () => setAt(p.id) }))}
        starred={[{ id: 'harbour', icon: 'file', label: 'Harbour' }]} />
    </div>
  )
}
