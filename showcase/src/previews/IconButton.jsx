import { useState } from 'react'
import { IconButton } from '@kolkrabbi/kol-hardware'

export const stage = 'md'
const ROW = { display: 'flex', alignItems: 'center', gap: 16 }

export default function IconButtonPreview() {
  const [on, setOn] = useState(false)
  return (
    <div style={ROW}>
      <IconButton icon="play-solid" active={on} onClick={() => setOn((o) => !o)} title="Play" />
    </div>
  )
}

export function examples() {
  return (
    <div style={ROW}>
      <IconButton icon="refresh" momentary onClick={() => {}} title="Retrigger" />
      <IconButton icon="x" disabled title="Clear" />
      <IconButton icon="grid" iconSize={14} onClick={() => {}} title="Grid" />
    </div>
  )
}
