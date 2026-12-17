import { useState } from 'react'
import { Field, FieldLabel, Switch } from '@kolkrabbi/kol-component'

export const title = 'Switch'
export const text = 'In a row: the words first, the switch at the end.'

export default function FieldSwitch() {
  const [on, setOn] = useState(false)
  return (
    <Field orientation="horizontal" className="w-full max-w-xs justify-between">
      <FieldLabel>Two-step sign-in</FieldLabel>
      <Switch checked={on} onChange={setOn} />
    </Field>
  )
}
