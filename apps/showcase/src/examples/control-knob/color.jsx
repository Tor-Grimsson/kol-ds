import { ControlKnob } from '@kolkrabbi/kol-hardware'
import { useState } from 'react'

export const title = 'Color and glow'
export const text = '`color` paints the cap on `cap` and the indicator on the others. `glow` lights the indicator up.'

const COLORS = ['var(--kol-palette-yellow)', 'var(--kol-palette-red)', 'var(--kol-accent-primary)', 'var(--kol-palette-green)']

function Knob(props) {
  const [value, setValue] = useState(40)
  return <ControlKnob size="lg" aria-label="Amount" value={value} onChange={setValue} {...props} />
}

export default function Example() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex gap-8">{COLORS.map((color) => <Knob key={color} variant="flat" color={color} glow />)}</div>
      <div className="flex gap-8">{COLORS.map((color) => <Knob key={color} variant="cap" color={color} />)}</div>
    </div>
  )
}
