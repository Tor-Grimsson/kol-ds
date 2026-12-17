import { useState } from 'react'
import { Slider } from '@kolkrabbi/kol-component'

export const title = 'Range'
export const text = 'Two equal thumbs on one track, the part between them filled. The ends never cross.'

export default function SliderDual() {
  const [from, setFrom] = useState(20)
  const [to, setTo] = useState(80)
  return <Slider className="w-72" variant="dual" label="Price" value={from} onChange={setFrom} value2={to} onChange2={setTo} />
}
