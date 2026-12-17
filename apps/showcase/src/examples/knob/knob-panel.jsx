import { useState } from 'react'
import { Knob } from '@kolkrabbi/kol-component'

export const title = 'KnobPanel'
export const text = 'The small knob of a hardware rack, with `variant="panel"`. `bipolar` rests in the middle.'

export default function KnobKnobPanel() {
  const [gain, setGain] = useState(60)
  const [pan, setPan] = useState(-20)
  const [rate, setRate] = useState(30)
  return (
    <div className="flex items-center gap-6">
      <Knob variant="panel" size="lg" label="Gain" value={gain} onChange={setGain} />
      <Knob variant="panel" size="lg" label="Pan" bipolar value={pan} onChange={setPan} />
      <Knob variant="panel" size="md" label="Rate" labelPlacement="row-right" value={rate} onChange={setRate} />
    </div>
  )
}
