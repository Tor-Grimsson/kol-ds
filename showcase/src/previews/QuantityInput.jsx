import { useState } from 'react'
import { QuantityInput } from '@kolkrabbi/kol-component'

/* Both control layouts ramp inline; size rides the toolbar picker. */
export const variants = ['default', 'field']
export const sizes = ['sm', 'md', 'lg']

export default function QuantityInputPreview({ variant = 'default', size = 'md' }) {
  const [qty, setQty] = useState(3)
  const [size16, setSize16] = useState(16)
  /* field (`controls="field"`, kolbox's until plan-2026-12-02-after-the-fold W1): the field between its − and + icon buttons */
  if (variant === 'field') return <div className="w-48"><QuantityInput controls="field" downLabel="Smaller text" upLabel="Larger text" ariaLabel="Text size" value={size16} min={14} max={22} step={2} unit="px" onChange={setSize16} /></div>
  return (
    <div className="flex flex-col gap-4">
      <QuantityInput value={qty} onChange={setQty} min={1} max={20} size={size} />
      <QuantityInput value={qty} onChange={setQty} min={1} max={20} size={size} controls="split" />
    </div>
  )
}
