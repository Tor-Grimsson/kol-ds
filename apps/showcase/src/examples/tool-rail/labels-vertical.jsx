import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { ToolRail } from '@kolkrabbi/kol-shell'

export const title = 'Labels down the side'
export const text = 'The icons alone, in a bar of 40. A tool with others has the triangle.'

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
    ? <ToolRail variant="labels" orientation="vertical" tools={TOOLS} value={tool} onChange={setTool} onClose={() => setOpen(false)} />
    : <Button variant="primary" onClick={() => setOpen(true)}>Edit points</Button>
}
