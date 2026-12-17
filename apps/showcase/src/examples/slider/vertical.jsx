import { useState } from 'react'
import { Slider } from '@kolkrabbi/kol-component'

export const title = 'Vertical'

export default function SliderVertical() {
  const [low, setLow] = useState(40)
  const [high, setHigh] = useState(70)
  return (
    <div className="flex items-end gap-8">
      <Slider direction="vertical" height={128} aria-label="Low" value={low} onChange={setLow} />
      <Slider direction="vertical" height={128} aria-label="High" value={high} onChange={setHigh} />
    </div>
  )
}
