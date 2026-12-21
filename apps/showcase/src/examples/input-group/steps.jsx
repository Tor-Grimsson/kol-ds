import { useState } from 'react'
import { Button, MenuDropdown, InputGroup } from '@kolkrabbi/kol-component'

export const title = 'Previous and next'
export const text = 'Buttons on either side of a MenuDropdown step through its list, one value at a time.'

const PRESETS = ['Waves', 'Grid', 'Rings', 'Noise', 'Stripes'].map((p) => ({ value: p, label: p }))

export default function Example() {
  const [at, setAt] = useState(0)
  const step = (by) => setAt((at + by + PRESETS.length) % PRESETS.length)
  return (
    <InputGroup aria-label="Preset" className="w-72">
      <Button variant="primary" size="md" iconOnly="chevron-left" aria-label="Previous" onClick={() => step(-1)} />
      <MenuDropdown size="md" ariaLabel="Preset" className="min-w-0 flex-1" value={PRESETS[at].value} options={PRESETS} onChange={(v) => setAt(PRESETS.findIndex((p) => p.value === v))} />
      <Button variant="primary" size="md" iconOnly="chevron-right" aria-label="Next" onClick={() => step(1)} />
    </InputGroup>
  )
}
