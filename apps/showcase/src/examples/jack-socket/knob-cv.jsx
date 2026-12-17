import { useState } from 'react'
import { KnobCv, SliderCv } from '@kolkrabbi/kol-hardware'

export const title = 'With a knob or a slider'
export const text = 'KnobCv and SliderCv set a CV input beside the control it moves. Hold the control to type a value.'

export default function JackSocketKnobCv() {
  const [cutoff, setCutoff] = useState(60)
  const [level, setLevel] = useState(40)
  return (
    <div className="flex w-64 flex-col gap-4 rounded-(--kol-radius-8) bg-ui-field p-6">
      <KnobCv label="Cutoff" value={cutoff} onChange={setCutoff} active />
      <SliderCv label="Level" value={level} onChange={setLevel} />
    </div>
  )
}
