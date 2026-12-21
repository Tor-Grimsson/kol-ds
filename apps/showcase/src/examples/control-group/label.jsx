import { useState } from 'react'
import { ControlGroup, ControlSlider, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'With a label'
export const text = 'The words come from a LabeledControl around it.'

export default function Example() {
  const [value, setValue] = useState(75)
  return (
    <LabeledControl horizontal label="Opacity" className="w-72">
      <ControlGroup aria-label="Opacity" value={value} onChange={setValue}>
        <ControlSlider />
      </ControlGroup>
    </LabeledControl>
  )
}
