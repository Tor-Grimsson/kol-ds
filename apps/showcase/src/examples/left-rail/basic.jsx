import { useState } from 'react'
import { LeftRail } from '@kolkrabbi/kol-component'

export const height = 480
export const fill = true

const PAGES = [{ id: 'one', label: 'Page 1' }, { id: 'two', label: 'Page 2' }]
const LAYERS = [{ id: 'title', icon: 'font', label: 'Title' }, { id: 'picture', icon: 'image', label: 'Picture' }, { id: 'ground', icon: 'frame', label: 'Ground' }]

export default function Example() {
  const [page, setPage] = useState('one')
  const [layer, setLayer] = useState('picture')
  return (
    <div className="flex h-[478px]">
      <LeftRail file="Harbour" place="Files"
        pages={PAGES.map((p) => ({ ...p, selected: p.id === page, onClick: () => setPage(p.id) }))}
        layers={LAYERS.map((l) => ({ ...l, depth: 0, selected: l.id === layer, onClick: () => setLayer(l.id) }))} />
    </div>
  )
}
