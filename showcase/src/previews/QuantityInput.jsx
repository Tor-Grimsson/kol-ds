import { useState } from 'react'
import { QuantityInput } from '@kolkrabbi/kol-component'

export const variants = ['default', 'field']
export const sizes = ['sm', 'md', 'lg']

export default function QuantityInputPreview({ variant = 'default', size = 'md' }) {
  const [qty, setQty] = useState(3)
  const [size16, setSize16] = useState(16)
  if (variant === 'field') return <div className="w-48"><QuantityInput controls="field" downLabel="Smaller text" upLabel="Larger text" ariaLabel="Text size" value={size16} min={14} max={22} step={2} unit="px" onChange={setSize16} /></div>
  return <QuantityInput value={qty} onChange={setQty} min={1} max={20} size={size} />
}

export function examples({ variant = 'default', size = 'md' }) {
  const [qty, setQty] = useState(3)
  if (variant === 'field') return null
  return <QuantityInput value={qty} onChange={setQty} min={1} max={20} size={size} controls="split" />
}
