import { useState } from 'react'
import { Button, HomeRail, IconFrame } from '@kolkrabbi/kol-component'
import { BrowserTopBar, ChassisHome } from '@kolkrabbi/kol-shell'

export const height = 480
export const fill = true

const HOUR = 3600000
const KINDS = {
  picture: { label: 'Picture', name: 'image', color: 'blue' },
  document: { label: 'Document', name: 'file-text', color: 'neutral' },
  deck: { label: 'Deck', name: 'presentation', color: 'red' },
}
const file = (id, name, kind, place, photo, hours) => ({ id, name, kind, place, thumb: `/samples/photos/${photo}.jpg`, modified: Date.now() - hours * HOUR, created: Date.now() - hours * 9 * HOUR })
const FILES = [
  file('harbour', 'Harbour', 'picture', 'coast', 'tt-01', 2),
  file('dawn', 'Dawn', 'picture', 'drafts', 'tt-02', 26),
  file('small-room', 'Small room', 'document', 'drafts', 'tt-03', 75),
  file('shore', 'Shore', 'deck', 'coast', 'tt-04', 190),
]
const PLACES = [{ id: 'recents', icon: 'clock', label: 'Recents' }, { id: 'drafts', icon: 'file', label: 'Drafts' }, { id: 'coast', icon: 'folder', label: 'Coast', folder: true }]
const COLUMNS = [{ accessor: 'name' }, { accessor: 'modified' }, { accessor: 'created' }]
const SORTS = [{ value: 'modified', label: 'Last modified' }, { value: 'created', label: 'Created' }, { value: 'name', label: 'Name' }]
const tile = (kind) => <IconFrame size="3xs" name={KINDS[kind].name} color={KINDS[kind].color} />

export default function Example() {
  const [files, setFiles] = useState(FILES)
  const [at, setAt] = useState('recents')
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState('all')
  const [sort, setSort] = useState('modified')
  const [selected, setSelected] = useState(new Set())
  const place = PLACES.find((p) => p.id === at)
  const inPlace = (p) => files.filter((f) => p.id === 'recents' || f.place === p.id)
  const shown = inPlace(place)
    .filter((f) => (kind === 'all' || f.kind === kind) && f.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : b[sort] - a[sort]))
  const create = (made) => setFiles([{ id: `new-${files.length}`, name: 'Untitled', kind: made, place: place.folder ? at : 'drafts', modified: Date.now(), created: Date.now() }, ...files])
  const star = (f) => setFiles(files.map((x) => (x.id === f.id ? { ...x, starred: !x.starred } : x)))
  const places = PLACES.map((p) => ({ id: p.id, icon: p.icon, label: p.label, count: inPlace(p).length, selected: p.id === at, onClick: () => { setAt(p.id); setSelected(new Set()) } }))
  return (
    <div className="h-[478px] w-full min-w-6xl mobile:min-w-0">
      <ChassisHome title={place.folder && place.label} places={places} columns={COLUMNS}
        cards={shown.map((f) => ({ ...f, icon: tile(f.kind) }))} cardProps={{ onOpen: () => {}, onStar: star }}
        selected={selected} onSelect={setSelected} scope={at}
        controls={{
          filters: [{ id: 'kind', label: 'Kind', value: kind, onChange: setKind, options: [{ value: 'all', label: 'All kinds' }, ...Object.entries(KINDS).map(([value, k]) => ({ value, label: k.label }))] }],
          sort: { value: sort, options: SORTS, onChange: setSort },
        }}
        sidebar={(
          <HomeRail title="Harbour" homeMenu={[[{ label: 'Settings', icon: 'settings-01', run: () => {} }]]} query={query} onQueryChange={setQuery} items={places}
            starred={files.filter((f) => f.starred).map((f) => ({ id: f.id, icon: KINDS[f.kind].name, label: f.name }))} account={{ name: 'Ada Berg', initial: 'A' }} />
        )}
        topBar={(
          <BrowserTopBar crumbs={[place.folder ? 'Home' : place.label]}
            actions={place.folder
              ? <Button variant="accent" size="md" iconLeft="plus" onClick={() => create('picture')}>Create</Button>
              : Object.entries(KINDS).map(([id, k]) => <Button key={id} size="md" radius="full" onClick={() => create(id)}>{tile(id)}{k.label}</Button>)} />
        )} />
    </div>
  )
}
