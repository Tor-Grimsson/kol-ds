import { useState } from 'react'
import { Toggle } from '@kolkrabbi/kol-component'

export const title = 'Primary'
export const text = 'A grey fill when it is off too. Without it there is no fill until hover.'

export default function Example() {
  const [on, setOn] = useState(false)
  return (
    <div className="flex gap-2">
      <Toggle size="md" pressed={on} onChange={setOn}>Snap</Toggle>
      <Toggle size="md" variant="primary" pressed={on} onChange={setOn}>Snap</Toggle>
    </div>
  )
}
