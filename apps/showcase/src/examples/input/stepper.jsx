import { useState } from 'react'
import { Input } from '@kolkrabbi/kol-component'

export const title = 'Stepper'
export const text = 'Arrows for a number. The arrow keys work too, and Shift steps by 10.'

export default function InputStepper() {
  const [size, setSize] = useState('16')

  return (
    <Input
      stepper
      size="md"
      width={120}
      value={size}
      onCommit={setSize}
      aria-label="Size"
    />
  )
}
