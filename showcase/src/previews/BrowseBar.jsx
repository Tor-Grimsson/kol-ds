import { useState } from 'react'
import { BrowseBar } from '@kolkrabbi/kol-shell'

export const frame = 220

const SORTS = [{ value: 'recent', label: 'Most recent' }, { value: 'title', label: 'Title' }]

export default function BrowseBarPreview() {
  const [sort, setSort] = useState('recent')
  const [view, setView] = useState('grid')
  return (
    <div className="w-full pb-5">
      <BrowseBar count="12 files" sort={{ value: sort, options: SORTS, onChange: setSort }} view={view} onView={setView} />
    </div>
  )
}
