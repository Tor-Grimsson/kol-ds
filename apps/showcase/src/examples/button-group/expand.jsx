import { useState } from 'react'
import { ButtonExpand, Input } from '@kolkrabbi/kol-component'

export const title = 'ButtonExpand'
export const text = 'The button opens sideways to what is in it: here an Input. It stays open while the field has text.'

export default function Example() {
  const [query, setQuery] = useState('')
  return (
    <ButtonExpand icon="search" label="Search" size="md">
      <Input type="search" size="md" iconLeft={null} aria-label="Search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} className="w-40" />
    </ButtonExpand>
  )
}
