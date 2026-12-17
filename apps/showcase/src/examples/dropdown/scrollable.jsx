import { useState } from 'react'
import { Dropdown } from '@kolkrabbi/kol-component'

export const title = 'Scrollable'
export const text = 'Past `maxRows` rows the list scrolls.'

const SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 64, 72, 96].map((n) => ({ value: n, label: `${n} px` }))

export default function DropdownScrollable() {
  const [size, setSize] = useState(16)
  return <Dropdown size="md" ariaLabel="Font size" maxRows={6} value={size} onChange={setSize} options={SIZES} />
}
