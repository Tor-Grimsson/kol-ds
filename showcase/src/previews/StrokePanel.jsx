import { useState } from 'react'
import { StrokePanel } from '@kolkrabbi/kol-component'

export const stage = 'sm'

export default function StrokePanelPreview() {
  const [size, setSize] = useState({ W: 40, H: 40 })
  const [side, setSide] = useState(null)
  const [end, setEnd] = useState('round')
  const [join, setJoin] = useState('miter')
  return (
    <div className="w-60">
      <StrokePanel size={size} onSize={(k, v) => setSize((s) => ({ ...s, [k]: v }))} side={side} onSide={setSide}
        end={end} onEnd={setEnd} join={join} onJoin={setJoin} corners />
    </div>
  )
}
