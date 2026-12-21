import { ControlKnob } from '@kolkrabbi/kol-hardware'
import { useState } from 'react'

export const title = 'Finish'
export const text = '`dark` is a black knob with a white mark, `light` a grey one with a black mark, `outline` lines in the color of the text.'

function Knob({ finish }) {
  const [value, setValue] = useState(60)
  return <ControlKnob variant="chickenhead" finish={finish} size="lg" aria-label={finish} value={value} onChange={setValue} />
}

export default function Example() {
  return <div className="flex items-center gap-12">{['dark', 'light', 'outline'].map((finish) => <Knob key={finish} finish={finish} />)}</div>
}
