import { useState } from 'react'
import { LabeledControl, LightPad } from '@kolkrabbi/kol-component'

export default function Example() {
  const [light, setLight] = useState({ angle: 315, strength: 80 })
  return (
    <LabeledControl horizontal label="Light" className="w-52">
      <LightPad {...light} onChange={setLight} />
    </LabeledControl>
  )
}
