import { useState } from 'react'
import { Stepper } from '@kolkrabbi/kol-component'

export const sizes = ['sm', 'md', 'lg', 'xs']

export default function StepperPreview({ size = 'sm' }) {
  const [v, setV] = useState(2)
  return <Stepper value={v} onChange={(e) => setV(e.target.value)} min={0} max={10} size={size} />
}

export function examples({ size = 'sm' }) {
  const [wave, setWave] = useState('tri')
  return (
    <div className="flex items-center gap-4">
      <Stepper value={wave} onChange={(e) => setWave(e.target.value)} options={['sine', 'tri', 'saw', 'sqr']} size={size} />
      <Stepper value={wave} onChange={(e) => setWave(e.target.value)} options={['sine', 'tri', 'saw', 'sqr']} size={size} layout="inline" className="uppercase" />
    </div>
  )
}
