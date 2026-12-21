import { useState } from 'react'
import { ControlGroup } from '@kolkrabbi/kol-component'
import { ControlKnob } from '@kolkrabbi/kol-hardware'

export const title = 'With a knob'
export const text = 'Any part that takes `value` and `onChange` can be the control.'

export default function Example() {
  const [value, setValue] = useState(90)
  return (
    <ControlGroup aria-label="Angle" min={0} max={360} step={15} formatValue={(v) => `${v}°`} value={value} onChange={setValue}>
      <ControlKnob size="md" />
    </ControlGroup>
  )
}
