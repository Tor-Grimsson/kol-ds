import { useState } from 'react'
import { Dropdown, Field, FieldLabel } from '@kolkrabbi/kol-component'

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

export default function DropdownBasic() {
  const [font, setFont] = useState('grotesk')
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Typeface</FieldLabel>
      <Dropdown size="md" className="w-full" value={font} onChange={setFont} options={FONTS} />
    </Field>
  )
}
