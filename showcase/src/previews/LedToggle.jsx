import { useState } from 'react'
import { LedToggle } from '@kolkrabbi/kol-hardware'

export const stage = 'md'
const ROW = { display: 'flex', alignItems: 'center', gap: 16 }

export const sizes = ['md', 'sm']

export default function TogglePreview({ size = 'md' }) {
  const [on, setOn] = useState(true)
  return (
    <div style={ROW}>
      <LedToggle size={size} value={on} onChange={setOn} label="sync" />
    </div>
  )
}

export function examples({ size = 'md' }) {
  const [on, setOn] = useState(true)
  const [fired, setFired] = useState(0)
  return (
    <div style={ROW}>
      <LedToggle size={size} value={false} onChange={() => setFired((n) => n + 1)} label={`trig ${fired}`} momentary />
      <LedToggle size={size} value={on} onChange={setOn} label="clk" blink blinkPeriodMs={800} />
      <LedToggle size={size} value={on} onChange={setOn} label="rec" horizontal />
      <LedToggle size={size} value={on} onChange={setOn} label="ok" color="var(--kol-ctl-led-green)" />
    </div>
  )
}
