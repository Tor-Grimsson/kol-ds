import { useState } from 'react'
import { Checkbox, FieldLegend, FieldSet } from '@kolkrabbi/kol-component'

export const title = 'Group'
export const text = 'Put related boxes under one name with FieldSet.'

const LAYERS = ['Rulers', 'Guides', 'Grid']

export default function Example() {
  const [shown, setShown] = useState(['Rulers', 'Guides'])
  return (
    <FieldSet>
      <FieldLegend>Show on the canvas</FieldLegend>
      <p className="kol-field-note m-0">Hidden things stay in the file.</p>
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
