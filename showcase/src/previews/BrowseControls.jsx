import { useState } from 'react'
import { BrowseControls } from '@kolkrabbi/kol-shell'

const SORTS = [{ value: 'recent', label: 'Most recent' }, { value: 'title', label: 'Title' }]
const ORDERS = { recent: [['asc', 'Oldest first'], ['desc', 'Newest first']], title: [['asc', 'A-Z'], ['desc', 'Z-A']] }

export default function BrowseControlsPreview() {
  const [type, setType] = useState('all')
  const [sort, setSort] = useState('recent')
  const [dir, setDir] = useState('desc')
  const [view, setView] = useState('grid')
  return (
    <BrowseControls
      filters={[{ id: 'type', label: 'Type', value: type, onChange: setType, options: [{ value: 'all', label: 'All types' }, { value: 'design', label: 'Design' }, { value: 'motion', label: 'Motion' }] }]}
      sort={{ value: sort, options: SORTS, onChange: setSort, dir, orders: ORDERS[sort], onDir: setDir }}
      view={view} onView={setView} />
  )
}
