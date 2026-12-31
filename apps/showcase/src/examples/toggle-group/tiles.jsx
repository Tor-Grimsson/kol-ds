import { useState } from 'react'
import { ToggleGroup } from '@kolkrabbi/kol-component'

export const title = 'Tiles'
export const text = 'Tiles in rows, under titles. The arrow keys move across and down.'

const LENGTHS = [
  { title: 'Short', options: ['1 s', '2 s', '3 s', '5 s'].map((v) => ({ value: v, label: v })) },
  { title: 'Long', options: ['10 s', '15 s', '30 s'].map((v) => ({ value: v, label: v })) },
]

export default function Example() {
  const [length, setLength] = useState('5 s')
  return <ToggleGroup size="md" className="max-w-80" ariaLabel="Length" columns={3} groups={LENGTHS} value={length} onChange={setLength} />
}
