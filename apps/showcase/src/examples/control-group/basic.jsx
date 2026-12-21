import { useState } from 'react'
import { ControlGroup, ControlSlider } from '@kolkrabbi/kol-component'

export default function Example() {
  const [value, setValue] = useState(75)
  return (
    <ControlGroup className="w-72" aria-label="Opacity" value={value} onChange={setValue}>
      <ControlSlider />
    </ControlGroup>
  )
}
