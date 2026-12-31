import { useState } from 'react'
import { MobilePlaces } from '@kolkrabbi/kol-shell'

const PLACES = [
  { items: [{ path: '/', label: 'Home', icon: 'home' }, { path: '/files', label: 'Files', icon: 'file', count: 12 }] },
  { label: 'Shelves', items: [{ path: '/posters', label: 'Posters', icon: 'folder', count: 4 }, { path: '/studies', label: 'Studies', icon: 'folder', count: 8 }] },
]

export const height = 384

export default function Example() {
  const [path, setPath] = useState('/files')
  return (
    <div className="relative mx-auto w-[390px] max-w-full" data-mobile-frame>
      <MobilePlaces places={PLACES} currentPath={path} onNavigate={setPath} />
    </div>
  )
}
