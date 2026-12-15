import { useState } from 'react'
import { FlipToggle } from '@kolkrabbi/kol-hardware'

export const stage = 'md'
const ROW = { display: 'flex', alignItems: 'center', gap: 16 }

export const variants = ['vertical', 'horizontal']

export default function FlipTogglePreview({ variant = 'vertical' }) {
  const [a, setA] = useState(true)
  return (
    <div style={ROW}>
      <FlipToggle value={a} onChange={setA} variant={variant} labelA="hi" labelB="lo" />
    </div>
  )
}

export function examples({ variant = 'vertical' }) {
  const [b, setB] = useState(1)
  return (
    <div style={ROW}>
      <FlipToggle value={b} onChange={setB} variant={variant} positions={3} labelA="a" labelB="b" labelC="c" />
    </div>
  )
}
