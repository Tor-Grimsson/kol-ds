import { useState } from 'react'
import { ToggleGroup } from '@kolkrabbi/kol-component'

const STYLES = [
  { value: 'bold', icon: 'bold', ariaLabel: 'Bold' },
  { value: 'italic', icon: 'italic', ariaLabel: 'Italic' },
  { value: 'underline', icon: 'underline', ariaLabel: 'Underline' },
]

export const title = 'Multiple'
export const text = 'Several can be on at once.'

export default function Example() {
  const [on, setOn] = useState(['bold', 'italic'])
  return <ToggleGroup size="md" variant="multiple" ariaLabel="Style" options={STYLES} value={on} onChange={setOn} />
}
