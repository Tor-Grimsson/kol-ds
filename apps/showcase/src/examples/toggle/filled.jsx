import { useState } from 'react'
import { Toggle } from '@kolkrabbi/kol-component'

export const title = 'Filled'
export const text = 'Pass `filled` to give it a fill when it is off too.'

export default function ToggleFilled() {
  const [on, setOn] = useState(false)
  return (
    <div className="flex gap-2">
      <Toggle size="md" pressed={on} onChange={setOn}>Snap</Toggle>
      <Toggle size="md" filled pressed={on} onChange={setOn}>Snap</Toggle>
    </div>
  )
}
