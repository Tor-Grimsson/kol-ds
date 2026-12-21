import { useState } from 'react'
import { ControlGroup, ControlSlider } from '@kolkrabbi/kol-component'

export const title = 'Text'
export const text = 'With `readout="text"` the value is only read. `formatValue` says how.'

export default function Example() {
  const [value, setValue] = useState(75)
  return (
    <ControlGroup className="w-72" aria-label="Opacity" readout="text" formatValue={(v) => `${v}%`} value={value} onChange={setValue}>
      <ControlSlider />
    </ControlGroup>
  )
}
