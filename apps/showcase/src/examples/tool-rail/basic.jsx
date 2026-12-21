import { useState } from 'react'
import { ToolSplit } from '@kolkrabbi/kol-component'
import { ToolRail } from '@kolkrabbi/kol-shell'

const GROUPS = [
  [{ id: 'select', icon: 'pointer-node', label: 'Select', kbd: 'V' }, { id: 'lasso', icon: 'lasso-select', label: 'Lasso', kbd: 'Q' }],
  [{ id: 'text', icon: 'font', label: 'Text', kbd: 'T' }],
  [{ id: 'pen', icon: 'pen-nib', label: 'Draw', kbd: 'P' }, { id: 'pencil', icon: 'pencil-plain', label: 'Pencil', kbd: 'B' }],
  [{ id: 'rect', icon: 'square', label: 'Rectangle', kbd: 'F' }, { id: 'ellipse', icon: 'circle', label: 'Circle', kbd: 'O' }],
  [{ id: 'hand', icon: 'hand', label: 'Hand', kbd: 'H' }, { id: 'zoom', icon: 'search-zoom', label: 'Zoom', kbd: 'Z' }],
]

const TOOLS = GROUPS.map((g) => (g.length > 1 ? { ...g[0], more: g } : g[0]))

export default function Example() {
  const [tool, setTool] = useState('select')
  const [timeline, setTimeline] = useState(true)
  return (
    <ToolRail tools={TOOLS} value={tool} onChange={setTool}
      end={<ToolSplit icon="panel-bottom" label="Timeline" lit={timeline} onClick={() => setTimeline((t) => !t)} />} />
  )
}
