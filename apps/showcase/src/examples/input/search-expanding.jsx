import { useState } from 'react'
import { SearchInput } from '@kolkrabbi/kol-component'

export const title = 'Search that opens'
export const text = 'With `expanding`, an icon button opens into the field. Escape closes it.'

export default function InputSearchExpanding() {
  const [query, setQuery] = useState('')
  return <SearchInput expanding size="md" value={query} onChange={(e) => setQuery(e.target.value)} />
}
