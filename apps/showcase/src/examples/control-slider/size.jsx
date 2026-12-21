import { useState } from 'react'
import { ControlSlider } from '@kolkrabbi/kol-component'

export const title = 'Size'
export const text = '`sm` has a 12 handle and `lg` a 16, each with a ring of the ground around it. In a ControlGroup a field of `xs` or `sm` takes `sm`, of `md` or `lg` takes `lg`.'

export default function Example() {
  const [sm, setSm] = useState(40)
  const [lg, setLg] = useState(40)
  return (
    <div className="flex w-72 flex-col gap-4">
      <ControlSlider size="sm" aria-label="Small" value={sm} onChange={setSm} />
      <ControlSlider size="lg" aria-label="Large" value={lg} onChange={setLg} />
    </div>
  )
}
