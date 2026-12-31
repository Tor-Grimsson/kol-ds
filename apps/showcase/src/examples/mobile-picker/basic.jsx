import { useState } from 'react'
import { MobilePicker } from '@kolkrabbi/kol-shell'

const VIEWS = [
  { value: 'grid', label: 'Grid', icon: 'grid' },
  { value: 'list', label: 'List', icon: 'list-bullet' },
]

export default function Example() {
  const [view, setView] = useState('grid')
  return <div className="w-[358px] max-w-full" data-density="phone"><MobilePicker label="View" options={VIEWS} value={view} onPick={setView} /></div>
}
