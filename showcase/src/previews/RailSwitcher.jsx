import { useState } from 'react'
import { RailSwitcher } from '@kolkrabbi/kol-component'
import { IconIdentity } from '@kolkrabbi/kol-identity'

const SPACES = [
  { value: 'home', icon: 'home-01', label: 'Home' },
  { value: 'file', icon: 'file', label: 'File' },
  { value: 'media', icon: 'image', label: 'Media' },
  { value: 'labs', icon: 'lab-flask', label: 'Labs' },
]
const FOOT = [{ value: 'settings', icon: 'settings-01', label: 'Settings' }]

export default function RailSwitcherPreview() {
  const [space, setSpace] = useState('home')
  return (
    <div className="h-[360px]">
      <RailSwitcher mark={<IconIdentity name="kol-ds" size={18} />} markLabel="KOL" items={SPACES} foot={FOOT} value={space} onSelect={(r) => setSpace(r.value)} />
    </div>
  )
}
