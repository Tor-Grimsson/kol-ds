import { useState } from 'react'
import { RailSwitcher, SwitcherTools } from '@kolkrabbi/kol-component'

export const fill = true

export default function Example() {
  const [tool, setTool] = useState('font')
  return (
    <div className="flex h-[286px]">
      <RailSwitcher markIcon="grid" value="file" items={[{ value: 'file', icon: 'file', label: 'File' }, { value: 'home', icon: 'home', label: 'Home' }]} />
      <SwitcherTools items={[{ value: 'font', icon: 'font', label: 'Font home' }, { value: 'layers', icon: 'layers', label: 'Layers' }]} value={tool} onSelect={(row) => setTool(row.value)} />
    </div>
  )
}
