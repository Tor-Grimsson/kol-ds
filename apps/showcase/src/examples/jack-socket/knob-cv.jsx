import { useState } from 'react'
import { KnobCv } from '@kolkrabbi/kol-hardware'

export const title = 'With a knob or a slider'
export const text = 'KnobCv sets a CV input beside the knob or slider it moves. Hold the control to type a value.'

export default function Example() {
  const [cutoff, setCutoff] = useState(60)
  const [level, setLevel] = useState(40)
  return (
    <div className="flex w-64 flex-col gap-4 rounded-(--kol-radius-8) bg-ui-field p-6">
      <KnobCv label="Cutoff" value={cutoff} onChange={setCutoff} active />
      <KnobCv control="slider" label="Level" value={level} onChange={setLevel} />
    </div>
  )
}
