import { useState } from 'react'
import { FieldGroup, Input, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Error and disabled'
export const text = 'What is wrong goes under the control and marks it invalid; a disabled field quiets with its words.'

export default function Example() {
  const [v, setV] = useState('nora@')
  const bad = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)
  return (
    <FieldGroup className="w-full max-w-xs">
      <LabeledControl size="md" label="Email" error={bad && 'Write the whole address, like nora@studio.com.'}>
        <Input size="md" width="100%" type="email" value={v} onChange={(e) => setV(e.target.value)} />
      </LabeledControl>
      <LabeledControl size="md" label="Workspace" description="Only an owner can rename it.">
        <Input size="md" width="100%" value="kolkrabbi" disabled />
      </LabeledControl>
    </FieldGroup>
  )
}
