import { useState } from 'react'
import { Rail, RailHeader, Tree } from '@kolkrabbi/kol-component'

export const title = 'In a rail'
export const text = 'The file tree of a sidebar: Tree in a docked Rail. The lit row stands in from both edges with its corners of 4.'
export const height = 384

const ITEMS = [
  { id: 'app', label: 'app', children: [
    { id: 'layout', label: 'layout.jsx' },
    { id: 'page', label: 'page.jsx' },
    { id: 'api', label: 'api', children: [{ id: 'hello', label: 'hello.js' }] },
  ] },
  { id: 'components', label: 'components', children: [
    { id: 'button', label: 'button.jsx' },
    { id: 'card', label: 'card.jsx' },
  ] },
  { id: 'readme', label: 'README.md' },
]

export default function TreeRail() {
  const [picked, setPicked] = useState('page')
  return (
    <div className="flex h-80 w-full overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08">
      <Rail mode="docked" side="left" aria-label="Files" header={<RailHeader docked title="Files" />} className="w-60">
        <Tree items={ITEMS} defaultOpen={['app', 'components']} selected={picked} onSelect={(item) => setPicked(item.id)} />
      </Rail>
      <div className="flex-1" />
    </div>
  )
}
