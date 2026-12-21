import { useState } from 'react'
import { ControlSlider, Progress } from '@kolkrabbi/kol-component'

export const title = 'Controlled'
export const text = 'The value is yours: here a ControlSlider sets it.'

export default function Example() {
  const [value, setValue] = useState(50)
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <Progress value={value} ariaLabel="Progress" />
      <ControlSlider value={value} onChange={setValue} aria-label="Progress" />
    </div>
  )
}
