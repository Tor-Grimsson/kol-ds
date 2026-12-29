import { useState } from 'react'
import { MobileHome, PhoneNav } from '@kolkrabbi/kol-shell'

export const title = 'Home'
export const text = 'The title with the user\'s picture, Start as a stack of big buttons, one with a menu, and the recent files. The app gives the sections and their order.'
export const fill = true
export const height = 844

const FILES = [
  { id: 'harbour', name: 'Harbour', sub: '2 hours ago', cover: '/samples/photos/tt-01.jpg', glyph: 'pen-tool', starred: true },
  { id: 'dawn', name: 'Dawn', sub: 'Yesterday', cover: '/samples/photos/tt-02.jpg', glyph: 'layers' },
  { id: 'room', name: 'Small room', sub: '3 days ago', cover: '/samples/photos/tt-03.jpg', glyph: 'layers' },
  { id: 'notes', name: 'Notes', sub: '8 days ago', glyph: 'presentation' },
]
const PLACES = [
  { path: '/home', label: 'Home', icon: 'home-nav' },
  { path: '/files', label: 'Files', icon: 'file-nav' },
  { path: '/chrome', label: 'Chrome', icon: 'panels-top-left', menu: [{ path: '/labs', label: 'Labs' }, { path: '/morph', label: 'Morph' }, { path: '/randomiser', label: 'Randomiser' }] },
  { path: '/docs', label: 'Docs', icon: 'book-open' },
  { path: '/settings', label: 'Settings', icon: 'settings-01' },
]
const menu = () => [[{ label: 'Rename', icon: 'edit', run: () => {} }, { label: 'Duplicate', icon: 'copy', run: () => {} }], [{ label: 'Delete', icon: 'trash', run: () => {} }]]

export default function Example() {
  const [place, setPlace] = useState('/home')
  return (
    <div className="relative mx-auto h-[844px] w-[390px] max-w-full overflow-hidden [contain:paint]" data-mobile-frame>
      <MobileHome user={{ name: 'Ada Berg' }} onAvatar={() => {}} sections={[
        { title: 'Start', presses: [
          { label: 'New file', icon: 'plus', onClick: () => {} },
          { label: 'Chrome', icon: 'panels-top-left', menu: [{ label: 'Labs', run: () => {} }, { label: 'Morph', run: () => {} }, { label: 'Randomiser', run: () => {} }] },
        ] },
        { title: 'Recents', files: FILES, onOpen: () => {}, menu },
      ]} />
      <PhoneNav items={PLACES} currentPath={place} onNavigate={setPlace} />
    </div>
  )
}
