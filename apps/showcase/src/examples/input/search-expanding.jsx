import { Input } from '@kolkrabbi/kol-component'
import { useState } from 'react'

export const title = 'Search that opens'
export const text = 'With `expanding`, an icon button opens into the field. Escape closes it.'

export default function Example() {
  const [query, setQuery] = useState('')
  return <Input type="search" expanding onClear={() => setQuery('')} size="md" value={query} onChange={(e) => setQuery(e.target.value)} />
}
