import { useState } from 'react'
import { SortHeader } from '@kolkrabbi/kol-component'

export default function SortHeaderPreview() {
  const [dir, setDir] = useState('asc')
  return <SortHeader label="Name" active dir={dir} onClick={() => setDir((d) => (d === 'asc' ? 'desc' : 'asc'))} />
}

export function examples() {
  return <SortHeader label="Date" />
}
