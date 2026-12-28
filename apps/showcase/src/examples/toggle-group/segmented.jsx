import { useState } from 'react'
import { ToggleGroup } from '@kolkrabbi/kol-component'

export const title = 'Segmented'
export const text = 'One lined well, the one that is on a raised chip, every option an equal share.'

const SIDES = ['All', 'White', 'Black'].map((label) => ({ value: label, label }))

export default function Example() {
  const [side, setSide] = useState('All')
  return <ToggleGroup size="lg" variant="segmented" className="w-full max-w-[360px]" ariaLabel="Side" options={SIDES} value={side} onChange={setSide} />
}
