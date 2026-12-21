import { useState } from 'react'
import { Button, Input, copyText } from '@kolkrabbi/kol-component'

export const title = 'Group'
export const text = 'Text, a count or a button at the end with `slotRight`, inside the same field.'

export default function Example() {
  const [query, setQuery] = useState('harbour')
  const [font, setFont] = useState('')
  const link = 'kolkrabbi.io/share/a81f'
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Input size="md" iconLeft="search" aria-label="Search" value={query} onChange={(e) => setQuery(e.target.value)} slotRight={query && <span className="text-meta">12 found</span>} />
      <Input size="md" value={link} readOnly aria-label="Share link" slotRight={<Button variant="ghost" iconOnly="copy" confirmIcon="check" aria-label="Copy to clipboard" onClick={() => copyText(link)} />} />
      <Input size="md" placeholder="Find a font" aria-label="Find a font" value={font} onChange={(e) => setFont(e.target.value)} slotRight={<Button size="xs" variant="ghost">Find</Button>} />
    </div>
  )
}
