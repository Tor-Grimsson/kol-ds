import { useState } from 'react'
import { SearchInput } from '@kolkrabbi/kol-component'

export const title = 'Search'
export const text = 'SearchInput: the search icon at the start, an x once there is text. Without `onChange` it opens something else, here with its shortcut.'

export default function InputSearch() {
  const [query, setQuery] = useState('')
  return (
    <div className="flex w-72 flex-col gap-4">
      <SearchInput size="md" aria-label="Search" value={query} onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery('')} />
      <SearchInput size="md" aria-label="Search the site" shortcutHint="⌘K" onClick={() => {}} />
      <SearchInput size="xs" aria-label="Search, 24 high" value={query} onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery('')} />
    </div>
  )
}
