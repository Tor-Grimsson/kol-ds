import { useState } from 'react'
import { Stroke } from '@kolkrabbi/kol-component'

export const title = 'A pen nib'
export const text = 'With `variant="nib"` it sets a pen\'s width and height, which side of the line it sits on, its ends and its corners. Side runs from 1, left of the line, through 0, on it, to -1, right of it.'

export default function StrokeNib() {
  const [size, setSize] = useState({ W: 40, H: 40 })
  const [side, setSide] = useState(0.5)
  const [end, setEnd] = useState('round')
  const [join, setJoin] = useState('miter')
  return (
    <div className="w-60">
      <Stroke variant="nib" size={size} onSize={(k, v) => setSize((s) => ({ ...s, [k]: v }))} side={side} onSide={setSide}
        end={end} onEnd={setEnd} join={join} onJoin={setJoin} corners />
    </div>
  )
}
