import { useState } from 'react'
import { ControlGroup, ControlSlider } from '@kolkrabbi/kol-component'

export const title = 'Range'
export const text = 'Two values give a field at each end.'

export default function Example() {
  const [value, setValue] = useState([25, 75])
  return (
    <ControlGroup className="w-72" aria-label="Price" value={value} onChange={setValue}>
      <ControlSlider knobs={2} />
    </ControlGroup>
  )
}
