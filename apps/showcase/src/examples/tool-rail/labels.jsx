import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { ToolRail } from '@kolkrabbi/kol-shell'

export const title = 'Words'
export const text = 'A second bar for a mode, as editing a shape\'s points. Give the first bar no `value` while it is open, so only one tool is lit.'

const TOOLS = [
  { id: 'move', icon: 'pointer-node', label: 'Move' },
  { id: 'lasso', icon: 'lasso-select', label: 'Lasso' },
  { divider: true },
  { id: 'bend', icon: 'bezier', label: 'Bend' },
  { id: 'cut', icon: 'scissors-open', label: 'Cut' },
  { id: 'more', label: 'More', more: [{ id: 'builder', icon: 'boolean-unite', label: 'Shape builder', kbd: 'M' }, { id: 'width', icon: 'stroke-weight', label: 'Variable width', kbd: '⇧W' }] },
]

export default function Example() {
  const [tool, setTool] = useState('move')
  const [open, setOpen] = useState(true)
  return open
    ? <ToolRail variant="labels" tools={TOOLS} value={tool} onChange={setTool} onClose={() => setOpen(false)} />
    : <Button variant="primary" onClick={() => setOpen(true)}>Edit points</Button>
}
