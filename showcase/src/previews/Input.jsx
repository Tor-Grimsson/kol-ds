import { useState } from 'react'
import { Input, Swatch } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['primary', 'outline', 'ghost']
export const tones = ['default', 'primary', 'secondary', 'inverted', 'outline', 'ghost', 'sunken']
export const sizes = ['sm', 'md', 'lg', 'xs']

export default function InputPreview({ variant = 'primary', tone = 'default', size = 'md' }) {
  const [v, setV] = useState('')
  const onChange = (e) => setV(e?.target?.value ?? e)
  return <Input variant={variant} tone={tone} size={size} placeholder={variant} value={v} onChange={onChange} />
}

export function examples({ size = 'md' }) {
  const [name, setName] = useState('scope-04')
  const [hex, setHex] = useState('FFCF33')
  const [x, setX] = useState('240')
  const [pct, setPct] = useState('100')
  const [frame, setFrame] = useState('Frame 1')
  const [scale, setScale] = useState('110%')
  return (
    <>
      <div className="flex items-center gap-2">
        <Input variant="outline" size="xs" value={name} onCommit={setName} placeholder="module name" chars={12} />
        <span className="kol-helper-8 text-meta" data-committed={name}>{name}</span>
      </div>
      <Input
        variant="primary"
        size="xs"
        slotLeft={<Swatch hex={`#${hex}`} size={18} />}
        chars={6}
        value={hex}
        onChange={(e) => setHex(e.target.value.replace(/^#/, '').toUpperCase())}
      />
      <div className="grid grid-cols-2 gap-2 max-w-55">
        <Input variant="property" size="xs" affordance="X" value={x} onChange={(e) => setX(e.target.value)} />
        <Input variant="property" size="xs" value={pct} onChange={(e) => setPct(e.target.value)} unit="%" />
      </div>
      <Input size="xs" stepper value={scale} onCommit={setScale} width={101} data-stepper />
      <Input size={size} iconLeft="search" placeholder="Search" />
      <Input variant="bare" hug value={frame} onCommit={setFrame} />
      <Input variant="bare" minChars={1} value="7" unit="s" onChange={() => {}} />
      <Input variant="bare" minChars={1} value="7" unit="s" unitQuiet onChange={() => {}} />
    </>
  )
}

export function Card() {
  const [v, setV] = useState('')
  return (
    <div className="w-full max-w-xs">
      <Input variant="primary" placeholder="Input" value={v} onChange={(e) => setV(e?.target?.value ?? e)} />
    </div>
  )
}
