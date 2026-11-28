import { useState } from 'react'
import { LabeledControl, WorkspaceSwitcher } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['default']

const WORKSPACES = [
  { value: 'personal', label: 'Personal / Kolkrabbi' },
  { value: 'studio', label: 'Studio' },
  { value: 'client', label: 'Studio / Olina' },
]

export default function WorkspaceSwitcherPreview() {
  const [ws, setWs] = useState('personal')
  return (
    <LabeledControl label="Workspace" className="w-max">
      <WorkspaceSwitcher workspaces={WORKSPACES} value={ws} onChange={setWs} />
    </LabeledControl>
  )
}
