import { ControlKnobGroup } from '@kolkrabbi/kol-hardware'
import { useState } from 'react'

function Knob(props) {
  const [value, setValue] = useState(60)
  return <ControlKnobGroup size="lg" glow aria-label="Amount" value={value} onChange={setValue} {...props} />
}

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-12">
      <Knob variant="flat" scale="ticks" color="var(--kol-palette-yellow)" />
      <Knob variant="bar" scale="ticks" ends color="var(--kol-palette-green)" />
      <Knob variant="chickenhead" scale="led" ends color="var(--kol-palette-yellow)" />
      <Knob variant="wheel" scale="numbers" color="var(--kol-palette-red)" />
    </div>
  )
}
