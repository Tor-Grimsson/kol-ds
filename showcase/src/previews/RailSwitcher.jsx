import { useState } from 'react'
import { RailSwitcher } from '@kolkrabbi/kol-component'
import { IconIdentity } from '@kolkrabbi/kol-identity'

/* the narrow rail at the far left that switches spaces: the mark, a divider, the spaces, the foot rows. The mark is the
 * host's own, passed through `mark` (the slot) */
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
