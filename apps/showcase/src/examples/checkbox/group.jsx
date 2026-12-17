import { useState } from 'react'
import { Checkbox, FieldDescription, FieldLegend, FieldSet } from '@kolkrabbi/kol-component'

export const title = 'Group'
export const text = 'Put related boxes under one name with FieldSet.'

const LAYERS = ['Rulers', 'Guides', 'Grid']

export default function CheckboxGroup() {
  const [shown, setShown] = useState(['Rulers', 'Guides'])
  return (
    <FieldSet>
      <FieldLegend>Show on the canvas</FieldLegend>
      <FieldDescription>Hidden things stay in the file.</FieldDescription>
      <div className="flex flex-col gap-3">
        {LAYERS.map((name) => (
          <Checkbox
            key={name}
            label={name}
            checked={shown.includes(name)}
            onChange={(on) => setShown(on ? [...shown, name] : shown.filter((x) => x !== name))}
          />
        ))}
      </div>
    </FieldSet>
  )
}
