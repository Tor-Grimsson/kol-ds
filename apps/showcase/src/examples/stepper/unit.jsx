import { useState } from 'react'
import { Stepper } from '@kolkrabbi/kol-component'

export const title = 'Unit'
export const text = '`unit` follows the number, quieter than it.'

export default function Example() {
  const [angle, setAngle] = useState(15)
  return <Stepper size="md" unit="°" value={angle} onChange={(e) => setAngle(e.target.value)} min={-90} max={90} aria-label="Rotate" />
}
