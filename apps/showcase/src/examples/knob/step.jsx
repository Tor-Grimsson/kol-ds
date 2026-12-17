import { useState } from 'react'
import { Knob } from '@kolkrabbi/kol-component'

export const title = 'Step'
export const text = 'Set `min`, `max` and `step`, and say how the value reads with `formatValue`.'

export default function KnobStep() {
  const [angle, setAngle] = useState(90)
  return <Knob label="Angle" value={angle} onChange={setAngle} min={0} max={360} step={15} formatValue={(v) => `${v}°`} />
}
