import { useState } from 'react'
import { MobileFiles } from '@kolkrabbi/kol-shell'

export const title = 'Files'
export const text = 'Tabs over the same rows as Recents. A row\'s dots open its menu, and so does a long press. A folder opens in place, and the filter button has the order.'
export const fill = true
export const height = 640

const file = (id, name, sub, photo, glyph) => ({ id, name, sub, cover: photo && `/samples/photos/${photo}.jpg`, glyph })
const MINE = [file('harbour', 'Harbour', '2 hours ago', 'tt-01', 'pen-tool'), file('dawn', 'Dawn', 'Yesterday', 'tt-02', 'layers'), { id: 'drafts', name: 'Drafts', sub: '1 file', folder: true, files: [file('room', 'Small room', '3 days ago', 'tt-03', 'layers')] }]
const LIBRARY = [file('shore', 'Shore', 'Photograph', 'tt-04', 'image'), file('hill', 'Hill', 'Photograph', 'tt-05', 'image'), file('road', 'Road', 'Photograph', 'tt-06', 'image')]
const menu = () => [[{ label: 'Rename', icon: 'edit', run: () => {} }, { label: 'Move to', icon: 'folder', run: () => {} }], [{ label: 'Delete', icon: 'trash', run: () => {} }]]

const ORDERS = [{ value: 'date', label: 'Last modified' }, { value: 'name', label: 'Name' }]

export default function Example() {
  const [folder, setFolder] = useState(null)
  const [sort, setSort] = useState('date')
  const mine = folder ? folder.files : sort === 'name' ? [...MINE].sort((a, b) => a.name.localeCompare(b.name)) : MINE
  return (
    <div className="relative mx-auto h-[640px] w-[390px] max-w-full overflow-hidden [contain:paint]" data-mobile-frame>
      <MobileFiles title={folder?.name} onBack={folder ? () => setFolder(null) : undefined} onOpen={(f) => f.folder && setFolder(f)} menu={menu} tabs={[{ value: 'mine', label: 'My files', files: mine, controls: { sort: { value: sort, options: ORDERS, onChange: setSort } } }, { value: 'library', label: 'Library', files: LIBRARY, menu: () => [[{ label: 'Add to my files', icon: 'plus', run: () => {} }]] }]} />
    </div>
  )
}
