import { useState } from 'react'
import { Checkbox, Field, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet } from '@kolkrabbi/kol-component'

export const title = 'Field group'
export const text = 'Sets stacked in a FieldGroup, a FieldSeparator between them.'

export default function FieldGroupExample() {
  const [on, setOn] = useState({ replies: true, due: true, done: false })
  const box = (k) => ({ checked: on[k], onChange: (v) => setOn({ ...on, [k]: v }) })
  return (
    <FieldGroup className="w-full max-w-xs">
      <FieldSet>
        <FieldLegend>Replies</FieldLegend>
        <Field orientation="horizontal">
          <Checkbox {...box('replies')} />
          <FieldLabel>Tell me on this computer</FieldLabel>
        </Field>
      </FieldSet>
      <FieldSeparator />
      <FieldSet>
        <FieldLegend>Tasks</FieldLegend>
        <Field orientation="horizontal">
          <Checkbox {...box('due')} />
          <FieldLabel>A task is due</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox {...box('done')} />
          <FieldLabel>A task is done</FieldLabel>
        </Field>
      </FieldSet>
    </FieldGroup>
  )
}
