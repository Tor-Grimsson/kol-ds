import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { PhoneLayout, PhoneListRow, PhoneRow } from '@kolkrabbi/kol-shell'

export const title = 'PhoneLayout'
export const text = "An app's frame on a phone: the title, the places bar at the foot, and the one rail that menus and settings open in."
export const fill = true
export const height = 640

const PLACES = [
  { path: '/files', label: 'Files', icon: 'folder' },
  { path: '/shared', label: 'Shared', icon: 'users' },
  { path: '/trash', label: 'Trash', icon: 'trash' },
]
const FILES = { '/files': ['Harbour', 'Dawn', 'Small room'], '/shared': ['Shore'], '/trash': [] }

export default function Example() {
  const [path, setPath] = useState('/files')
  const [sort, setSort] = useState('Newest first')
  const [open, setOpen] = useState(false)
  const rail = { title: 'Sort by', flush: true, onClose: () => setOpen(false), content: ['Newest first', 'Name'].map((s) => <PhoneListRow key={s} label={s} lit={s === sort} onClick={() => { setSort(s); setOpen(false) }} />) }
  const files = sort === 'Name' ? [...FILES[path]].sort() : FILES[path]
  return (
    <div className="relative mx-auto h-[640px] w-[390px] max-w-full overflow-hidden [contain:paint]">
      <PhoneLayout places={PLACES} currentPath={path} onNavigate={setPath} title={PLACES.find((p) => p.path === path).label}
        end={<Button iconOnly="settings-sliders" radius="full" aria-label="Sort" onClick={() => setOpen(true)} />} rail={open && rail}>
        {files.map((name) => <PhoneRow key={name} title={name} onClick={() => {}} />)}
      </PhoneLayout>
    </div>
  )
}
