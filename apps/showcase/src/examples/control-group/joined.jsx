import { useState } from 'react'
import { ControlGroup, ControlSlider, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Joined'
export const text = '`variant="joined"` makes the slider and its number one field. `suffix` puts small text after the number.'

const ROWS = [['Refraction', 80], ['Depth', 22], ['Frost', 4]]

export default function Example() {
  const [values, setValues] = useState(Object.fromEntries(ROWS))
  const [opacity, setOpacity] = useState(50)
  return (
    <div className="flex w-52 flex-col gap-2">
      {ROWS.map(([name]) => (
        <LabeledControl key={name} horizontal label={name}>
          <ControlGroup variant="joined" aria-label={name} value={values[name]} onChange={(next) => setValues((all) => ({ ...all, [name]: next }))}><ControlSlider /></ControlGroup>
        </LabeledControl>
      ))}
      <LabeledControl horizontal label="Opacity">
        <ControlGroup variant="joined" suffix="%" aria-label="Opacity" value={opacity} onChange={setOpacity}><ControlSlider /></ControlGroup>
      </LabeledControl>
      <LabeledControl horizontal label="Depth">
        <ControlGroup variant="joined" disabled aria-label="Depth" value={40}><ControlSlider /></ControlGroup>
      </LabeledControl>
    </div>
  )
}
