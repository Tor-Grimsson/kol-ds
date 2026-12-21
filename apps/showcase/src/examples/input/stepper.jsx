import { useState } from 'react'
import { Input } from '@kolkrabbi/kol-component'

export const title = 'Stepper'
export const text = 'Arrows for a number. The arrow keys work too, and Shift steps by 10. `min` and `max` stop it, and `options` gives it a list in place of numbers.'

export default function Example() {
  const [size, setSize] = useState('16')

  return (
    <Input
      stepper
      min={8}
      max={72}
      size="md"
      width={120}
      value={size}
      onCommit={setSize}
      aria-label="Size"
    />
  )
}
