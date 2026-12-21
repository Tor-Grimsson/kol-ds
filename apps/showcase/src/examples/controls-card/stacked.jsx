import { useState } from 'react'
import { ControlGroup, ControlSlider, ControlsCard, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Stacked'
export const text = 'Set `stacked` and the controls go in a row over the preview, for a preview as wide as the card.'
export const height = 384

const WEIGHTS = [{ value: 300, label: 'Light' }, { value: 400, label: 'Regular' }, { value: 700, label: 'Bold' }]

export default function Example() {
  const [weight, setWeight] = useState(400)
  const [size, setSize] = useState(40)
  return (
    <ControlsCard stacked size="md" className="w-full" options={WEIGHTS} value={weight} onChange={setWeight} label="Weight"
      preview={<p className="m-0 px-4 text-auto" style={{ fontWeight: weight, fontSize: size }}>Quiet harbours</p>}>
      <LabeledControl horizontal labelWidth="fit-content" label="Size" className="w-56"><ControlGroup aria-label="Size" min={16} max={72} value={size} onChange={setSize}><ControlSlider /></ControlGroup></LabeledControl>
    </ControlsCard>
  )
}
