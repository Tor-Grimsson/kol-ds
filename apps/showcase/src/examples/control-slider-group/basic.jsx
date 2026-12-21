import { useState } from 'react'
import { ControlSliderGroup } from '@kolkrabbi/kol-component'

export default function Example() {
  const [value, setValue] = useState(40)
  return <ControlSliderGroup scale="lines" numbers aria-label="Level" value={value} onChange={setValue} />
}
