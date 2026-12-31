import { useState } from 'react'
import { LabeledControl, LightPad } from '@kolkrabbi/kol-component'

export const title = 'Angle only'
export const text = 'Without a `strength` the light stays at one distance, and there is one field.'

export default function Example() {
  const [angle, setAngle] = useState(45)
  return (
    <LabeledControl horizontal label="Direction" className="w-52">
      <LightPad aria-label="Direction" angle={angle} onChange={(next) => setAngle(next.angle)} />
    </LabeledControl>
  )
}
