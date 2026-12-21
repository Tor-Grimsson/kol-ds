import { useState } from 'react'
import { ToolRail } from '@kolkrabbi/kol-shell'

export const title = 'Down the side'
export const text = 'A tool with others has a small triangle. Hold it, or press the right arrow key, to open them.'

const PENS = [{ id: 'pen', icon: 'pen-nib', label: 'Draw', kbd: 'P' }, { id: 'pencil', icon: 'pencil-plain', label: 'Pencil', kbd: 'B' }]
const SHAPES = [{ id: 'rect', icon: 'square', label: 'Rectangle', kbd: 'R' }, { id: 'ellipse', icon: 'circle', label: 'Circle', kbd: 'O' }]
const TOOLS = [
  { id: 'select', icon: 'pointer-node', label: 'Select', kbd: 'V' },
  { ...PENS[0], more: PENS },
  { ...SHAPES[0], more: SHAPES },
  { divider: true },
  { id: 'hand', icon: 'hand', label: 'Hand', kbd: 'H' },
]

export default function Example() {
  const [tool, setTool] = useState('select')
  return <ToolRail orientation="vertical" tools={TOOLS} value={tool} onChange={setTool} />
}
