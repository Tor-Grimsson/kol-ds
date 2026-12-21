import { useState } from 'react'
import { ControlGroup, ControlSliderGroup } from '@kolkrabbi/kol-component'

export const title = 'In a ControlGroup'
export const text = 'Stacked, the label and the field sit above a lying one, and above and below one that stands.'

export default function Example() {
  const [level, setLevel] = useState(40)
  const [gain, setGain] = useState(40)
  return (
    <div className="flex items-start gap-12">
      <div className="w-56"><ControlGroup label="Level" direction="stacked" input="ghost" value={level} onChange={setLevel}><ControlSliderGroup length={160} scale="stops" side="both" snap /></ControlGroup></div>
      <ControlGroup label="Gain" direction="stacked" input="ghost" value={gain} onChange={setGain}><ControlSliderGroup direction="vertical" scale="lines" /></ControlGroup>
    </div>
  )
}
