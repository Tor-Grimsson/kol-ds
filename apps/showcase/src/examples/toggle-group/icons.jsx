import { useState } from 'react'
import { ToggleGroup } from '@kolkrabbi/kol-component'

export const title = 'Icons'
export const text = 'Icon buttons joined in one outlined group, a line between them. Use it beside a sort, as the grid or list switch.'

const VIEWS = [
  { value: 'grid', icon: 'grid', ariaLabel: 'Grid view' },
  { value: 'list', icon: 'list-bullet', ariaLabel: 'List view' },
]

export default function ToggleGroupIcons() {
  const [view, setView] = useState('grid')
  return <ToggleGroup icons ariaLabel="View" options={VIEWS} value={view} onChange={setView} />
}
