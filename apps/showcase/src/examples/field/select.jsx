import { useState } from 'react'
import { Dropdown, Field, FieldDescription, FieldLabel } from '@kolkrabbi/kol-component'

export const title = 'Select'
export const text = 'A Dropdown takes the label the same way.'

const ROLES = [{ value: 'editor', label: 'Editor' }, { value: 'viewer', label: 'Viewer' }]

export default function FieldSelect() {
  const [role, setRole] = useState('editor')
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Role</FieldLabel>
      <Dropdown size="md" className="w-full" options={ROLES} value={role} onChange={setRole} />
      <FieldDescription>Viewers can look and leave comments.</FieldDescription>
    </Field>
  )
}
