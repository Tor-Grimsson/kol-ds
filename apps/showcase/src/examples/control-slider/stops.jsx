import { useState } from 'react'
import { ControlSlider } from '@kolkrabbi/kol-component'

export const title = 'Stops'
export const text = 'Pass `stops` and those values are marked under the track. `step` makes the handle land on them.'

export default function Example() {
  const [value, setValue] = useState(50)
  return <ControlSlider className="w-72" aria-label="Quality" step={25} stops={[0, 25, 50, 75, 100]} value={value} onChange={setValue} />
}
