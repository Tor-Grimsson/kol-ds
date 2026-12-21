import { useState } from 'react'
import { ControlSlider } from '@kolkrabbi/kol-component'

export const title = 'Two knobs'
export const text = '`knobs={2}` puts two handles on one track, the part between them filled. The value is `[low, high]`, the ends never cross, and the part between them drags both.'

export default function Example() {
  const [value, setValue] = useState([20, 80])
  return <ControlSlider knobs={2} className="w-72" aria-label="Price" value={value} onChange={setValue} />
}
