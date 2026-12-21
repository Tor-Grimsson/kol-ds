import { useState } from 'react'
import { Checkbox, FieldGroup, LabeledControl, Switch } from '@kolkrabbi/kol-component'

export const title = 'Checkbox and switch'
export const text = 'Beside their words: a box before them, a switch at the end of the row.'

export default function Example() {
  const [keep, setKeep] = useState(true)
  const [weekly, setWeekly] = useState(false)
  return (
    <FieldGroup className="w-full max-w-sm">
      <LabeledControl size="md" controlFirst label="Keep me signed in" description="On this computer for 30 days.">
        <Checkbox checked={keep} onChange={setKeep} />
      </LabeledControl>
      <LabeledControl size="md" align="end" label="Weekly summary" description="An email each Monday with last week's work.">
        <Switch checked={weekly} onChange={setWeekly} />
      </LabeledControl>
    </FieldGroup>
  )
}
