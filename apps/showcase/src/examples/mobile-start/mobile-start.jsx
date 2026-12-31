import { MobileStart } from '@kolkrabbi/kol-shell'

export const title = 'A start with its files in a rail'
export const text = 'The app\'s name, a line and its icon, two big buttons, and the files in a rail. A folder opens in the rail, Back leaves it, and Search looks in every folder.'
export const fill = true
export const height = 844

const photo = (id, name, sub) => ({ id, name, sub, cover: `/samples/photos/${id}.jpg` })
const FILES = [
  { id: 'trips', name: 'Trips', files: [photo('tt-01', 'Harbour', '2.1 MB'), photo('tt-02', 'Dawn', '1.4 MB'), { id: 'north', name: 'North', files: [photo('tt-06', 'Road', '1.9 MB')] }] },
  { id: 'home', name: 'Home', files: [photo('tt-03', 'Small room', '2.6 MB')] },
  { id: 'drafts', name: 'Drafts', files: [] },
  photo('tt-04', 'Shore', '3.2 MB'),
  photo('tt-05', 'Hill', '1.1 MB'),
  { id: 'notes', name: 'Notes', sub: '4 KB', glyph: 'file' },
]
const menu = () => [[{ label: 'Rename', icon: 'edit', run: () => {} }], [{ label: 'Delete', icon: 'trash', run: () => {} }]]

export default function Example() {
  return (
    <div className="relative mx-auto h-[844px] w-[390px] max-w-full overflow-hidden [contain:paint]" data-mobile-frame>
      <MobileStart name="Preview" line="Look at your files and mark them up" icon="/samples/photos/tt-07.jpg" files={FILES} onOpen={() => {}} menu={menu}
        presses={[{ label: 'New file', icon: 'plus', onClick: () => {} }, { label: 'Open a file', icon: 'folder', onClick: () => {} }]}
        more={[[{ label: 'New folder', icon: 'folder', run: () => {} }]]} />
    </div>
  )
}
