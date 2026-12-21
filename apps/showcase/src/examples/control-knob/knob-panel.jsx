import { ControlKnob } from '@kolkrabbi/kol-hardware'
import { useState } from 'react'


export const title = 'Panel'
export const text = 'The small knob of a hardware rack, with `variant="panel"`: 24, 32, 40 or 64 as `xs`, `sm`, `md` and `lg`. `bipolar` rests in the middle.'

export default function Example() {
  const [gain, setGain] = useState(60)
  const [pan, setPan] = useState(-20)
  const [rate, setRate] = useState(30)
  return (
    <div className="flex items-center gap-6">
      <ControlKnob variant="panel" size="md" label="Gain" value={gain} onChange={setGain} />
      <ControlKnob variant="panel" size="md" label="Pan" bipolar value={pan} onChange={setPan} />
      <ControlKnob variant="panel" size="sm" label="Rate" labelPlacement="row-right" value={rate} onChange={setRate} />
    </div>
  )
}
