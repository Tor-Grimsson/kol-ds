import { useState } from 'react'
import { MenuDropdown } from '@kolkrabbi/kol-component'

export const title = 'Scrollable'
export const text = 'Past `maxRows` rows the list scrolls.'

const SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 64, 72, 96].map((n) => ({ value: n, label: `${n} px` }))

export default function Example() {
  const [size, setSize] = useState(16)
  return <MenuDropdown size="md" ariaLabel="Font size" maxRows={6} value={size} onChange={setSize} options={SIZES} />
}
