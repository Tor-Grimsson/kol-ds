import { useState } from 'react'
import { LabeledControl, Slider, Input } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['default', 'panel']

export default function LabeledControlPreview({ variant = 'default' }) {
  const [n, setN] = useState(8)
  if (variant === 'panel') {
    const dot = <span className="block size-2 rounded-full bg-fg-64" />
    return <LabeledControl variant="panel" label="top" labelPosition="top" gap={4}>{dot}</LabeledControl>
  }
  return (
    <div className="grid grid-cols-2 gap-6 max-w-md">
      <LabeledControl label={`COLUMNS · ${n}`}>
        <Slider min={1} max={32} value={n} onChange={setN} />
      </LabeledControl>
    </div>
  )
}

export function examples({ variant = 'default' }) {
  const [hex, setHex] = useState('AD5038')
  const [email, setEmail] = useState('alex@studio.design')
  if (variant === 'panel') {
    const dot = <span className="block size-2 rounded-full bg-fg-64" />
    return (
      <div className="flex items-center gap-4">
        {['bottom', 'left', 'right'].map((pos) => (
          <LabeledControl key={pos} variant="panel" label={pos} labelPosition={pos} gap={4}>{dot}</LabeledControl>
        ))}
      </div>
    )
  }
  return (
    <div className="grid grid-cols-2 gap-6 max-w-md">
      <LabeledControl label="HEX" hint="6-char">
        <Input prefix="#" value={hex} onChange={(e) => setHex(e.target.value)} chars={6} />
      </LabeledControl>
    </div>
  )
}
