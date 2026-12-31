import { MobileFileList } from '@kolkrabbi/kol-shell'

const file = (id, name, sub, photo, glyph) => ({ id, name, sub, cover: photo && `/samples/photos/${photo}.jpg`, glyph })
const FILES = [file('harbour', 'Harbour', '2 hours ago', 'tt-01', 'pen-tool'), file('dawn', 'Dawn', 'Yesterday', 'tt-02', 'layers'), file('room', 'Small room', '3 days ago', 'tt-03', 'layers'), file('notes', 'Notes', '8 days ago', null, 'presentation')]
const menu = () => [[{ label: 'Rename', icon: 'edit', run: () => {} }, { label: 'Duplicate', icon: 'copy', run: () => {} }], [{ label: 'Delete', icon: 'trash', run: () => {} }]]

export const height = 384

export default function Example() {
  return (
    <div className="relative mx-auto w-[390px] max-w-full" data-mobile-frame>
      <MobileFileList files={FILES} onOpen={() => {}} menu={menu} />
    </div>
  )
}
