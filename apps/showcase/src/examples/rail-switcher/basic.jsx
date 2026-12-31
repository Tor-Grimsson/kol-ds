import { useState } from 'react'
import { RailSwitcher } from '@kolkrabbi/kol-component'

export const fill = true

const SPACES = [{ value: 'home', icon: 'home', label: 'Home' }, { value: 'file', icon: 'file', label: 'File' }, { value: 'folder', icon: 'folder', label: 'Files' }]

export default function Example() {
  const [space, setSpace] = useState('home')
  return (
    <div className="flex h-[286px]">
      <RailSwitcher markIcon="grid" value={space} onMark={() => {}} onSelect={(row) => row.value && setSpace(row.value)} items={SPACES}
        foot={[{ icon: 'settings-01', label: 'Settings', onClick: () => {} }]} />
    </div>
  )
}
