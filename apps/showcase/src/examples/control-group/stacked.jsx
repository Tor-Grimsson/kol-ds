import { useState } from 'react'
import { ControlGroup, ControlSlider } from '@kolkrabbi/kol-component'
import { ControlKnob } from '@kolkrabbi/kol-hardware'

export const title = 'Stacked and ghost'
export const text = '`label` names it. `direction="stacked"` puts the label and the field above a slider and around a knob. `input="ghost"` has no fill and no line until you type.'

export default function Example() {
  const [size, setSize] = useState(40)
  const [amount, setAmount] = useState(40)
  return (
    <div className="flex items-start gap-12">
      <div className="w-64"><ControlGroup label="Size" direction="stacked" input="ghost" value={size} onChange={setSize}><ControlSlider /></ControlGroup></div>
      <ControlGroup label="Amount" direction="stacked" input="ghost" value={amount} onChange={setAmount}><ControlKnob size="md" /></ControlGroup>
    </div>
  )
}
