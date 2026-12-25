import { useState } from 'react'
import { PhoneNav } from '@kolkrabbi/kol-shell'

const PLACES = [
  { path: '/home', icon: 'clock', label: 'Recents' },
  { path: '/home/search', icon: 'search', label: 'Search' },
  { path: '/home/activity', icon: 'bell', label: 'Activity' },
  { path: '/home/mirror', icon: 'cursor-click', size: 27, label: 'Mirror' },
  { path: '/labs', icon: 'globe', label: 'Labs' },
  { path: '/randomiser', icon: 'refresh', label: 'Randomiser' },
  { path: '/settings', icon: 'nav-settings', label: 'Settings' },
]

export default function PhoneNavPreview() {
  const [path, setPath] = useState('/home')
  return (
    <div className="relative mx-auto h-[280px] w-[390px] max-w-full overflow-hidden [contain:paint]">
      <PhoneNav items={PLACES} currentPath={path} onNavigate={setPath} />
    </div>
  )
}
