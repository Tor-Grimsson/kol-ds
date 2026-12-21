import { useState } from 'react'
import { Input } from '@kolkrabbi/kol-component'

export const title = 'Search'
export const text = 'With `type="search"`: the search icon at the start, an x once there is text. Read-only with an `onClick` it opens something else, here with its shortcut.'

export default function Example() {
  const [query, setQuery] = useState('')
  return (
    <div className="flex w-72 flex-col gap-4">
      <Input type="search" size="md" aria-label="Search" value={query} onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery('')} />
      <Input type="search" size="md" aria-label="Search the site" shortcut="⌘K" onClick={() => {}} readOnly />
      <Input type="search" aria-label="Search, 24 high" value={query} onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery('')} />
    </div>
  )
}
