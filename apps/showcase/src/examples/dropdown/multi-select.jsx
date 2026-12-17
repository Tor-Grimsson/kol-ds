import { useState } from 'react'
import { MultiSelect } from '@kolkrabbi/kol-component'

export const title = 'MultiSelect'
export const text = 'Several settings in one list, a column each. It stays open while you pick.'

const GROUPS = [
  { id: 'weight', label: 'Weight', options: [{ value: 'light', label: 'Light' }, { value: 'regular', label: 'Regular' }, { value: 'bold', label: 'Bold' }] },
  { id: 'width', label: 'Width', options: [{ value: 'narrow', label: 'Narrow' }, { value: 'normal', label: 'Normal' }, { value: 'wide', label: 'Wide' }] },
]

export default function MultiSelectExample() {
  const [value, setValue] = useState({ weight: 'regular', width: 'normal' })
  return <MultiSelect size="md" groups={GROUPS} value={value} onChange={(id, v) => setValue({ ...value, [id]: v })} />
}
