import { useState } from 'react'
import { MenuDropdown, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Select'
export const text = 'A MenuDropdown takes the label the same way.'

const ROLES = [{ value: 'editor', label: 'Editor' }, { value: 'viewer', label: 'Viewer' }]

export default function Example() {
  const [role, setRole] = useState('editor')
  return (
    <LabeledControl size="md" className="w-full max-w-xs" label="Role" description="Viewers can look and leave comments.">
      <MenuDropdown size="md" className="w-full" options={ROLES} value={role} onChange={setRole} />
    </LabeledControl>
  )
}
