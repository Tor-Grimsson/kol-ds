import { useState } from 'react'
import { Knob } from '@kolkrabbi/kol-component'

export const stage = 'sm'

export const variants = ['dial', 'panel']
export const sizes = ['md', 'sm', 'lg', 'xl']

export default function RotaryDialPreview({ variant = 'dial', size = 'md' }) {
  const [a, setA] = useState(40)
  if (variant === 'panel') {
    return (
      <div className="flex items-center gap-4">
        <Knob variant="panel" value={a} onChange={setA} label="gain" size={size} />
      </div>
    )
  }
  return (
    <div className="flex items-start gap-8">
      <Knob value={a} onChange={setA} />
    </div>
  )
}

export function examples({ variant = 'dial', size = 'md' }) {
  const [b, setB] = useState(65)
  const [c, setC] = useState(20)
  const [pan, setPan] = useState(-20)
  if (variant === 'panel') {
    return (
      <div className="flex items-center gap-4">
        <Knob variant="panel" value={pan} onChange={setPan} label="pan" bipolar size={size} />
        <Knob variant="panel" value={c} onChange={setC} label="rate" labelPlacement="row-right" labelMinWidth={28} size={size} />
      </div>
    )
  }
  return (
    <div className="flex items-start gap-8">
      <Knob label="A" value={b} onChange={setB} />
      <Knob label="Drive" value={c} onChange={setC} step={5} size={64} />
    </div>
  )
}
