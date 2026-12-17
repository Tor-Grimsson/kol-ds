import { useState } from 'react'
import { Slider } from '@kolkrabbi/kol-component'

export const title = 'Stops'
export const text = 'Pass `stops` and those values are marked under the track. `step` makes the thumb land on them.'

export default function SliderStops() {
  const [value, setValue] = useState(50)
  return <Slider className="w-72" label="Quality" step={25} stops={[0, 25, 50, 75, 100]} value={value} onChange={setValue} />
}
