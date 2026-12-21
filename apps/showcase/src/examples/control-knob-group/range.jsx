import { ControlKnobGroup } from '@kolkrabbi/kol-hardware'
import { useState } from 'react'

export const title = 'Range'
export const text = 'Two points on the ring. The part between them drags both, and between them a full turn goes from one to the other. The knob still turns past them.'

export default function Example() {
  const [value, setValue] = useState(50)
  const [range, setRange] = useState([25, 75])
  return <ControlKnobGroup variant="flat" size="lg" scale="led" color="var(--kol-palette-red)" glow aria-label="Focus" value={value} onChange={setValue} range={range} onRangeChange={setRange} />
}
