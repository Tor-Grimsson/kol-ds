import { useState } from 'react'
import { LedKey } from '@kolkrabbi/kol-hardware'

export const stage = 'md'
const ROW = { display: 'flex', alignItems: 'center', gap: 16 }

export default function LedKeyPreview() {
  const [on, setOn] = useState(false)
  return (
    <div style={ROW}>
      <LedKey icon="play-solid" active={on} onClick={() => setOn((o) => !o)} title="Play" />
    </div>
  )
}

export function examples() {
  return (
    <div style={ROW}>
      <LedKey icon="refresh" momentary onClick={() => {}} title="Retrigger" />
      <LedKey icon="x" disabled title="Clear" />
      <LedKey icon="grid" iconSize={14} onClick={() => {}} title="Grid" />
    </div>
  )
}
