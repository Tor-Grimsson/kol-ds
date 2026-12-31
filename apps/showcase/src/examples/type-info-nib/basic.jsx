import { useState } from 'react'
import { Button, MenuDropdown, TypeInfoNib } from '@kolkrabbi/kol-component'

const STYLES = [{ value: '', label: 'No style' }, { value: 'broad', label: 'Broad' }, { value: 'fine', label: 'Fine' }]

export default function Example() {
  const [nib, setNib] = useState({ width: 30, height: 15, angle: null })
  const [style, setStyle] = useState('broad')
  const set = (key) => (value) => { setNib((all) => ({ ...all, [key]: value })); setStyle('') }
  return (
    <TypeInfoNib {...nib} numbers={{ setWidth: set('width'), setHeight: set('height'), setAngle: set('angle') }}>
      <MenuDropdown fused={false} size="xs" ariaLabel="Stroke style" className="w-28" options={STYLES} value={style} onChange={setStyle} />
      <Button size="xs" variant="ghost" onClick={() => setNib({ width: 30, height: 15, angle: 45 })}>Reset</Button>
    </TypeInfoNib>
  )
}
