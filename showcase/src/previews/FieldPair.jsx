import { useState } from 'react'
import { FieldPair, Input } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['filled', 'slots']

/* two values read together — a position, a size */
export default function FieldPairPreview({ variant = 'filled' }) {
  const [x, setX] = useState('1471')
  const [y, setY] = useState('516')
  /* slots (`first` and `second`, kolbox's until plan-2026-11-29-one-set-fold): two slots in equal cells 8 apart, a trailing node after */
  if (variant === 'slots') {
    return (
      <div className="w-52">
        <FieldPair
          first={<Input prefix="X" value={x} onChange={(e) => setX(e.target.value)} width="100%" />}
          second={<Input prefix="Y" value={y} onChange={(e) => setY(e.target.value)} width="100%" />} />
      </div>
    )
  }
  return (
    <div className="w-60">
      <FieldPair variant={variant} fields={[
        { prefix: 'X', value: x, onChange: (e) => setX(e.target.value), inputMode: 'numeric' },
        { prefix: 'Y', value: y, onChange: (e) => setY(e.target.value), inputMode: 'numeric' },
      ]} />
    </div>
  )
}
