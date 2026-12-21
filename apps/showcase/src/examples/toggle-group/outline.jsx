import { useState } from 'react'
import { ToggleGroup } from '@kolkrabbi/kol-component'

export const title = 'Outline'
export const text = 'The one that is on is darker, with a line around it.'

const VIEWS = [
  { value: 'grid', icon: 'grid', ariaLabel: 'Grid view' },
  { value: 'list', icon: 'list-bullet', ariaLabel: 'List view' },
]

export default function Example() {
  const [view, setView] = useState('grid')
  return <ToggleGroup size="md" variant="outline" ariaLabel="View" options={VIEWS} value={view} onChange={setView} />
}
