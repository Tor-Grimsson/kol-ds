import { useState } from 'react'
import { Stepper } from '@kolkrabbi/kol-component'

export const title = 'Options'
export const text = 'Step through a list with `options`. It starts again at each end.'

export default function StepperOptions() {
  const [wave, setWave] = useState('sine')
  return <Stepper size="md" className="w-28" options={['sine', 'square', 'saw']} value={wave} onChange={(e) => setWave(e.target.value)} aria-label="Wave" />
}
