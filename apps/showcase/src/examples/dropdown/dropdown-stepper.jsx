import { useState } from 'react'
import { DropdownStepper } from '@kolkrabbi/kol-component'

export const title = 'DropdownStepper'
export const text = 'Buttons on either side step through the list, one value at a time.'

const PRESETS = ['Waves', 'Grid', 'Rings', 'Noise', 'Stripes'].map((p) => ({ value: p, label: p }))

export default function DropdownStepperExample() {
  const [at, setAt] = useState(0)
  return (
    <div className="flex w-72 items-center gap-1">
      <DropdownStepper size="md" value={PRESETS[at].value} options={PRESETS} onChange={(v) => setAt(PRESETS.findIndex((p) => p.value === v))}
        onStep={(d) => setAt((at + d + PRESETS.length) % PRESETS.length)} />
    </div>
  )
}
