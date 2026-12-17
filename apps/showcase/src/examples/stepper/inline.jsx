import { useState } from 'react'
import { Stepper } from '@kolkrabbi/kol-component'

export const title = 'Inline'
export const text = '`layout="inline"` puts the arrows left and right of the value, with no field.'

export default function StepperInline() {
  const [fps, setFps] = useState('30')
  return <Stepper size="md" layout="inline" options={['24', '25', '30', '60']} value={fps} onChange={(e) => setFps(e.target.value)} />
}
