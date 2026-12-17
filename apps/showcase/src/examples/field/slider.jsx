import { useState } from 'react'
import { Field, FieldDescription, FieldLabel, Slider } from '@kolkrabbi/kol-component'

export const title = 'Slider'
export const text = 'The label over the track, the values it holds in the line under it.'

export default function FieldSlider() {
  const [from, setFrom] = useState(200)
  const [to, setTo] = useState(800)
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Price</FieldLabel>
      <FieldDescription>From {from} € to {to} €.</FieldDescription>
      <Slider variant="dual" readout="none" min={0} max={1000} step={10} value={from} onChange={setFrom} value2={to} onChange2={setTo} />
    </Field>
  )
}
