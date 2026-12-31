import { useState } from 'react'
import { EditBar } from '@kolkrabbi/kol-component'
import { GLYPHS, PARAMS, TILES } from '../../samples/glyphs.js'

export const height = 384

export default function Example() {
  const [view, setView] = useState('grid')
  const [search, setSearch] = useState('')
  const [live, setLive] = useState('H')
  return (
    <div className="h-80 w-60 bg-surface-secondary">
      <EditBar list={GLYPHS} tiles={TILES} params={PARAMS} view={view} onView={setView} search={search} onSearch={setSearch} live={live} onPress={setLive} />
    </div>
  )
}
