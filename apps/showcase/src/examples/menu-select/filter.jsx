import { useState } from 'react'
import { MenuSelect } from '@kolkrabbi/kol-component'

export const title = 'Filter'
export const text = '`tickVariant="checkbox"` ends each row with a checkbox and `foot` is the button under them. With `showTicked` the button takes the accent and says what is ticked.'

const KINDS = ['Content generation', 'Shaders', 'Styling', 'Editing', 'Format & resize', 'Fun & creative', 'Product & brand', 'File organization', 'Import & export', 'Other']

export default function Example() {
  const [on, setOn] = useState([])
  const flip = (kind) => setOn((list) => (list.includes(kind) ? list.filter((k) => k !== kind) : [...list, kind]))
  return (
    <MenuSelect size="xs" variant="outline" icon="list-bullet" label="Category" chevron showTicked tickVariant="checkbox"
      items={KINDS.map((kind) => ({ label: kind, type: 'checkbox', checked: on.includes(kind), onClick: () => flip(kind) }))}
      foot={on.length ? { label: 'Clear all', onClick: () => setOn([]) } : undefined} />
  )
}
