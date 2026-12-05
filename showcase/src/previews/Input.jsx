import { useState } from 'react'
import { Input, ColorSwatch } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* The main instance takes the variant and size pickers (2026-09-30 — filled and outline used to
 * stack); the examples below it are different PROPS (commit on blur, a slot, a property pair),
 * not variants of the same thing. */
export const variants = ['filled', 'outline']
export const tones = ['default', 'primary', 'secondary', 'inverted', 'outline', 'ghost', 'grey', 'sunken']
export const sizes = ['sm', 'md', 'lg', 'xs']

export default function InputPreview({ variant = 'filled', tone = 'default', size = 'md' }) {
  const [v, setV] = useState('')
  const [name, setName] = useState('scope-04')
  const [hex, setHex] = useState('FFCF33')
  const [x, setX] = useState('240')
  const [pct, setPct] = useState('100')
  const [frame, setFrame] = useState('Frame 1')
  const [scale, setScale] = useState('110%')
  const onChange = (e) => setV(e?.target?.value ?? e)
  return (
    <>
      <Input variant={variant} tone={tone} size={size} placeholder={variant} value={v} onChange={onChange} />
      {/* xs + onCommit (ControlsXsRung, 2026-09-01): the panel rung, committing on blur / Enter — the value beside it is what was committed */}
      <div className="flex items-center gap-2">
        <Input variant="outline" size="xs" value={name} onCommit={setName} placeholder="module name" chars={12} />
        <span className="kol-helper-8 text-meta" data-committed={name}>{name}</span>
      </div>
      {/* paint bar — slotLeft puts the swatch INSIDE the shell: one container */}
      <Input
        variant="filled"
        size="sm"
        slotLeft={<ColorSwatch hex={`#${hex}`} size={18} />}
        chars={6}
        value={hex}
        onChange={(e) => setHex(e.target.value.replace(/^#/, '').toUpperCase())}
      />
      {/* property fields — dim affordance, hugging value, unit ADJACENT */}
      <div className="grid grid-cols-2 gap-2 max-w-55">
        <Input variant="property" size="sm" affordance="X" value={x} onChange={(e) => setX(e.target.value)} />
        <Input variant="property" size="sm" value={pct} onChange={(e) => setPct(e.target.value)} unit="%" />
      </div>
      {/* `stepper` (2026-12-04): the up and down arrows at the right end, each a press of the arrow key */}
      <Input size="sm" stepper value={scale} onCommit={setScale} width={101} data-stepper />
      {/* a glyph before the value (the search field), and bare: no chrome, the width its text's (a rename in place) */}
      <Input size={size} iconLeft="search" placeholder="Search" />
      <Input variant="bare" hug value={frame} onCommit={setFrame} />
      {/* bare with `minChars={1}`: a one-digit time cell, its unit in the value's type */}
      <Input variant="bare" minChars={1} value="7" unit="s" onChange={() => {}} />
      {/* `unitQuiet`: the unit in the affixes' muted ink, 2 after the value (the timeline's time cells) */}
      <Input variant="bare" minChars={1} value="7" unit="s" unitQuiet onChange={() => {}} />
    </>
  )
}

/* Index card: one canonical instance. */
export function Card() {
  const [v, setV] = useState('')
  return (
    <div className="w-full max-w-xs">
      <Input variant="filled" placeholder="Input" value={v} onChange={(e) => setV(e?.target?.value ?? e)} />
    </div>
  )
}
