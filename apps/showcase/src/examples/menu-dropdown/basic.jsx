import { useState } from 'react'
import { MenuDropdown, LabeledControl } from '@kolkrabbi/kol-component'

const FONTS = [
  { heading: 'Sans' },
  { value: 'grotesk', label: 'Grotesk' },
  { value: 'geometric', label: 'Geometric' },
  { value: 'humanist', label: 'Humanist' },
  { divider: true },
  { heading: 'Serif' },
  { value: 'old-style', label: 'Old style' },
  { value: 'slab', label: 'Slab' },
]

export default function Example() {
  const [font, setFont] = useState('grotesk')
  return (
    <LabeledControl size="md" className="w-full max-w-xs" label="Typeface">
      <MenuDropdown size="md" className="w-full" value={font} onChange={setFont} options={FONTS} />
    </LabeledControl>
  )
}
