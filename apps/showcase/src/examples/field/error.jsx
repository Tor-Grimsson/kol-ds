import { useState } from 'react'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from '@kolkrabbi/kol-component'

export const title = 'Error and disabled'
export const text = 'What is wrong goes under the control and marks it invalid; a disabled field quiets with its words.'

export default function FieldStates() {
  const [v, setV] = useState('nora@')
  const bad = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)
  return (
    <FieldGroup className="w-full max-w-xs">
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input size="md" width="100%" type="email" value={v} onChange={(e) => setV(e.target.value)} />
        <FieldError>{bad && 'Write the whole address, like nora@studio.com.'}</FieldError>
      </Field>
      <Field disabled>
        <FieldLabel>Workspace</FieldLabel>
        <Input size="md" width="100%" value="kolkrabbi" />
        <FieldDescription>Only an owner can rename it.</FieldDescription>
      </Field>
    </FieldGroup>
  )
}
