import { useState } from 'react'
import { ToggleGroup } from '@kolkrabbi/kol-component'

export const title = 'Exclusive'
export const text = 'Without `multiple`, one is always on.'

const ALIGN = [
  { value: 'left', icon: 'text-align-left', ariaLabel: 'Left' },
  { value: 'center', icon: 'text-align-center', ariaLabel: 'Center' },
  { value: 'right', icon: 'text-align-right', ariaLabel: 'Right' },
]

export default function ToggleGroupSingle() {
  const [align, setAlign] = useState('left')
  return <ToggleGroup size="md" ariaLabel="Alignment" options={ALIGN} value={align} onChange={setAlign} />
}
