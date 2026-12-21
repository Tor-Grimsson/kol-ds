import { useState } from 'react'
import { ControlSlider } from '@kolkrabbi/kol-component'

export const title = 'Fader'
export const text = '`variant="fader"` has a wide cap. It lies down, or stands with `direction="vertical"`. Its marks are a ControlSliderGroup.'

export default function Example() {
  const [low, setLow] = useState(40)
  const [high, setHigh] = useState(70)
  return (
    <div className="flex items-center gap-12">
      <ControlSlider variant="fader" aria-label="Level" value={low} onChange={setLow} />
      <ControlSlider variant="fader" size="lg" direction="vertical" aria-label="Gain" value={high} onChange={setHigh} />
    </div>
  )
}
