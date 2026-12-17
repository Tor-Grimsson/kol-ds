import { useState } from 'react'
import { Progress, Slider } from '@kolkrabbi/kol-component'

export const title = 'Controlled'
export const text = 'The value is yours: here a Slider sets it.'

export default function ProgressControlled() {
  const [value, setValue] = useState(50)
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <Progress value={value} ariaLabel="Progress" />
      <Slider value={value} onChange={setValue} readout="none" aria-label="Progress" />
    </div>
  )
}
