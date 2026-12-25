import { useState } from 'react'
import { PhoneNav } from '@kolkrabbi/kol-shell'

export const title = 'PhoneNav'
export const text = "An app's places at the foot of the screen. Up to five stand in the bar; with more, the first four stand there and More lists the rest."

const PLACES = [
  { path: '/files', icon: 'clock', label: 'Recents' },
  { path: '/search', icon: 'search', label: 'Search' },
  { path: '/activity', icon: 'bell', label: 'Activity' },
  { path: '/labs', icon: 'globe', label: 'Labs' },
  { path: '/pictures', icon: 'image', label: 'Pictures' },
  { path: '/settings', icon: 'settings-01', label: 'Settings' },
]

export default function Example() {
  const [path, setPath] = useState('/files')
  return (
    <div className="relative mx-auto h-60 w-[390px] max-w-full overflow-hidden [contain:paint]">
      <PhoneNav items={PLACES} currentPath={path} onNavigate={setPath} />
    </div>
  )
}
