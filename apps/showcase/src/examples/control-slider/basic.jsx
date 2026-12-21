import { useState } from 'react'
import { ControlSlider } from '@kolkrabbi/kol-component'

export default function Example() {
  const [value, setValue] = useState(75)
  return <ControlSlider className="w-72" aria-label="Opacity" value={value} onChange={setValue} />
}
