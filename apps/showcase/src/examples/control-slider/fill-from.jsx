import { useState } from 'react'
import { ControlGroup, ControlSlider } from '@kolkrabbi/kol-component'

export const title = 'Fill from'
export const text = 'On a track that crosses 0, `fillFrom={0}` starts the fill at 0.'

export default function Example() {
  const [value, setValue] = useState(0.5)
  return (
    <div className="w-64">
      <ControlGroup aria-label="Balance" min={-1} max={1} step={0.01} value={value} onChange={setValue}><ControlSlider fillFrom={0} /></ControlGroup>
    </div>
  )
}
