import { useState } from 'react'
import { Checkbox, FieldGroup, FieldLegend, FieldSeparator, FieldSet, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Field group'
export const text = 'Sets stacked in a FieldGroup, a FieldSeparator between them.'

export default function Example() {
  const [on, setOn] = useState({ replies: true, due: true, done: false })
  const box = (k) => ({ checked: on[k], onChange: (v) => setOn({ ...on, [k]: v }) })
  return (
    <FieldGroup className="w-full max-w-xs">
      <FieldSet>
        <FieldLegend>Replies</FieldLegend>
        <LabeledControl size="md" controlFirst label="Tell me on this computer">
          <Checkbox {...box('replies')} />
        </LabeledControl>
      </FieldSet>
      <FieldSeparator />
      <FieldSet>
        <FieldLegend>Tasks</FieldLegend>
        <LabeledControl size="md" controlFirst label="A task is due">
          <Checkbox {...box('due')} />
        </LabeledControl>
        <LabeledControl size="md" controlFirst label="A task is done">
          <Checkbox {...box('done')} />
        </LabeledControl>
      </FieldSet>
    </FieldGroup>
  )
}
