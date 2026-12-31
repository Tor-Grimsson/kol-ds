import { useState } from 'react'
import { ControlGroup, ControlSlider, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Track'
export const text = '`track` takes a CSS background for the whole track, so its ends say what they do. There is no filled part.'

const WARM = 'linear-gradient(to right, var(--kol-palette-blue), var(--kol-palette-yellow))'
const TINT = 'linear-gradient(to right, var(--kol-palette-teal), var(--kol-palette-magenta))'

export default function Example() {
  const [warm, setWarm] = useState(0)
  const [tint, setTint] = useState(20)
  return (
    <div className="flex w-72 flex-col gap-4">
      <LabeledControl label="Temperature">
        <ControlGroup aria-label="Temperature" min={-100} max={100} value={warm} onChange={setWarm}><ControlSlider track={WARM} defaultValue={0} /></ControlGroup>
      </LabeledControl>
      <LabeledControl label="Tint">
        <ControlGroup aria-label="Tint" min={-100} max={100} value={tint} onChange={setTint}><ControlSlider track={TINT} defaultValue={0} /></ControlGroup>
      </LabeledControl>
    </div>
  )
}
