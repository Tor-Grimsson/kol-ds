import { useState } from 'react'
import { ToolRail } from '@kolkrabbi/kol-shell'

export const title = 'Column'
export const text = 'Without `variant` it is a floating column beside the canvas. `more` adds a round button under it with the rest.'

const TOOLS = [
  { id: 'select', icon: 'pointer', label: 'Select', kbd: 'V' },
  { id: 'rect', icon: 'square', label: 'Rectangle', kbd: 'R' },
  { id: 'ellipse', icon: 'circle', label: 'Ellipse', kbd: 'O' },
  { id: 'text', icon: 'type', label: 'Text', kbd: 'T' },
  { id: 'pen', icon: 'pen', label: 'Pen', kbd: 'P' },
]
const MORE = [
  { label: 'Hand', icon: 'hand', kbd: 'H', onClick: () => {} },
  { label: 'Zoom', icon: 'search-zoom', kbd: 'Z', onClick: () => {} },
]

export default function ToolRailColumn() {
  const [tool, setTool] = useState('select')
  return <ToolRail tools={TOOLS} value={tool} onChange={setTool} more={MORE} />
}
