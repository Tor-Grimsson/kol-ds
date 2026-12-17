import { useState } from 'react'
import { ToggleGroup } from '@kolkrabbi/kol-component'

const STYLES = [
  { value: 'bold', icon: 'bold', ariaLabel: 'Bold' },
  { value: 'italic', icon: 'italic', ariaLabel: 'Italic' },
  { value: 'underline', icon: 'underline', ariaLabel: 'Underline' },
]

export default function ToggleGroupBasic() {
  const [on, setOn] = useState(['bold', 'italic'])
  return <ToggleGroup size="md" multiple ariaLabel="Style" options={STYLES} value={on} onChange={setOn} />
}
