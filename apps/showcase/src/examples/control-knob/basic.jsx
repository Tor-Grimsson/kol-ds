import { ControlKnob } from '@kolkrabbi/kol-hardware'
import { useState } from 'react'

const LOOKS = ['flat', 'cap', 'scalloped', 'bar', 'chickenhead', 'wheel']

function Knob({ variant }) {
  const [value, setValue] = useState(40)
  return <ControlKnob variant={variant} size="lg" aria-label={variant} value={value} onChange={setValue} />
}

export default function Example() {
  return <div className="flex flex-wrap items-center gap-10">{LOOKS.map((variant) => <Knob key={variant} variant={variant} />)}</div>
}
