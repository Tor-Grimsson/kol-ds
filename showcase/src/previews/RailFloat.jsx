import { useState } from 'react'
import { RailFloat, LabeledControl, Slider, ToggleSwitch } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export default function RailFloatPreview() {
  const [v, setV] = useState(64)
  const [on, setOn] = useState(true)
  return (
    <div className="dark flex flex-wrap items-start gap-6">
      <RailFloat title="Layer" foldable>
        <LabeledControl horizontal label="Visible">
          <div className="flex w-full justify-end"><ToggleSwitch checked={on} onChange={setOn} aria-label="Visible" /></div>
        </LabeledControl>
        <LabeledControl label="Opacity" hint={`${v}%`}>
          <Slider aria-label="Opacity" value={v} onChange={setV} />
        </LabeledControl>
      </RailFloat>
    </div>
  )
}

export function examples() {
  return (
    <div className="dark flex flex-wrap items-start gap-6">
      <RailFloat title="Layer" foldable defaultFolded />
    </div>
  )
}
