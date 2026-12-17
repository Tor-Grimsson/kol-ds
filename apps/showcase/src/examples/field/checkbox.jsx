import { useState } from 'react'
import { Checkbox, Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, Switch } from '@kolkrabbi/kol-component'

export const title = 'Checkbox and switch'
export const text = 'Beside their words: a box before them, a switch at the end of the row.'

export default function FieldToggles() {
  const [keep, setKeep] = useState(true)
  const [weekly, setWeekly] = useState(false)
  return (
    <FieldGroup className="w-full max-w-sm">
      <Field orientation="horizontal">
        <Checkbox checked={keep} onChange={setKeep} />
        <FieldContent>
          <FieldLabel>Keep me signed in</FieldLabel>
          <FieldDescription>On this computer for 30 days.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel>Weekly summary</FieldLabel>
          <FieldDescription>An email each Monday with last week's work.</FieldDescription>
        </FieldContent>
        <Switch checked={weekly} onChange={setWeekly} />
      </Field>
    </FieldGroup>
  )
}
