import { useState } from 'react'
import { ControlGroup, ControlSlider, FunctionPlot, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Samples'
export const text = 'Pass values you already have as `samples`, and set the range with `min` and `max`.'

const STEPS = [0, 0, 0.25, 0.25, 0.5, 0.5, 1, 1, 0.75, 0.75, 0.25, 0.25]

export default function Example() {
  const [u, setU] = useState(40)
  return (
    <div className="flex w-72 flex-col gap-4">
      <FunctionPlot samples={STEPS} min={0} max={1} cursor={u / 100} height={64} />
      <LabeledControl horizontal label="Position"><ControlGroup aria-label="Position" min={0} max={100} value={u} onChange={setU}><ControlSlider /></ControlGroup></LabeledControl>
    </div>
  )
}
