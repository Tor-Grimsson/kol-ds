import { ControlKnob } from '@kolkrabbi/kol-hardware'
import { ControlGroup } from '@kolkrabbi/kol-component'
import { useState } from 'react'

export const title = 'Step'
export const text = 'Set `min`, `max` and `step`. A ControlGroup shows the value beside it, and `formatValue` says how it reads.'

export default function Example() {
  const [angle, setAngle] = useState(90)
  return (
    <ControlGroup label="Angle" min={0} max={360} step={15} formatValue={(v) => `${v}°`} value={angle} onChange={setAngle}>
      <ControlKnob size="md" />
    </ControlGroup>
  )
}
