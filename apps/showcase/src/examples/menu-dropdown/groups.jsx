import { useState } from 'react'
import { Badge, MenuDropdown } from '@kolkrabbi/kol-component'

export const title = 'Named groups'
export const text = 'With `fused={false}` the list stands free of its button. A `heading` names a group and `mark` stands right after a name.'

const EFFECTS = [
  { heading: 'Flat' },
  { value: 'wave', label: 'Wave' },
  { value: 'ripple', label: 'Ripple' },
  { divider: true },
  { heading: 'Depth' },
  { value: 'tunnel', label: 'Tunnel', mark: <Badge size="xs" variant="secondary">3D</Badge> },
  { value: 'cylinder', label: 'Cylinder', mark: <Badge size="xs" variant="secondary">3D</Badge> },
  { value: 'shadow', label: 'Shadow' },
]

export default function Example() {
  const [effect, setEffect] = useState('wave')
  return <MenuDropdown fused={false} variant="primary" className="w-48" ariaLabel="Effect" value={effect} onChange={setEffect} options={EFFECTS} />
}
