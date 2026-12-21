import { useState } from 'react'
import { ControlSlider, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Slider'
export const text = 'The label over the track, the values it holds in the line under it.'

export default function Example() {
  const [[from, to], setPrice] = useState([200, 800])
  return (
    <LabeledControl size="md" className="w-full max-w-xs" label="Price" description={`From ${from} € to ${to} €.`}>
      <ControlSlider knobs={2} min={0} max={1000} step={10} value={[from, to]} onChange={setPrice} />
    </LabeledControl>
  )
}
