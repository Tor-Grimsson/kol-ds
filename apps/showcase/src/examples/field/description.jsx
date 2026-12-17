import { useState } from 'react'
import { Field, FieldDescription, FieldLabel, Input } from '@kolkrabbi/kol-component'

export const title = 'Help'
export const text = 'A line under the control, read out with it.'

export default function FieldHelp() {
  const [v, setV] = useState('')
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Username</FieldLabel>
      <Input size="md" width="100%" value={v} onChange={(e) => setV(e.target.value)} placeholder="nora" />
      <FieldDescription>Letters and numbers, 3 to 20 of them.</FieldDescription>
    </Field>
  )
}
