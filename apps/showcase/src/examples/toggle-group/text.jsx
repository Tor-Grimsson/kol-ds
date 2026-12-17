import { useState } from 'react'
import { ToggleGroup } from '@kolkrabbi/kol-component'

export const title = 'Text'
export const text = 'A button can have an icon, a label or both.'

const VIEWS = [
  { value: 'grid', icon: 'grid', label: 'Grid' },
  { value: 'list', icon: 'list-bullet', label: 'List' },
]

export default function ToggleGroupText() {
  const [view, setView] = useState('grid')
  return <ToggleGroup size="md" ariaLabel="View" options={VIEWS} value={view} onChange={setView} />
}
