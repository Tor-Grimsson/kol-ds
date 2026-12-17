import { useState } from 'react'
import { Menu } from '@kolkrabbi/kol-component'
import { ToolRail, ToolRailSlot } from '@kolkrabbi/kol-shell'

const GROUPS = [
  [{ id: 'select', icon: 'pointer', label: 'Select', kbd: 'V' }, { id: 'lasso', icon: 'lasso-select', label: 'Lasso', kbd: 'Q' }],
  [{ id: 'text', icon: 'tool-text', label: 'Text', kbd: 'T' }],
  [{ id: 'pen', icon: 'pen-nib', label: 'Draw', kbd: 'P' }, { id: 'pencil', icon: 'pencil-plain', label: 'Pencil', kbd: 'B' }],
  [{ id: 'rect', icon: 'square', label: 'Rectangle', kbd: 'F' }, { id: 'ellipse', icon: 'circle', label: 'Circle', kbd: 'O' }],
  [{ id: 'hand', icon: 'hand', label: 'Hand', kbd: 'H' }, { id: 'zoom', icon: 'search-zoom', label: 'Zoom', kbd: 'Z' }],
]

export default function ToolRailBasic() {
  const [tool, setTool] = useState('select')
  const [open, setOpen] = useState(null)
  const [timeline, setTimeline] = useState(true)
  const tools = GROUPS.map((g) => (g.length > 1 ? { ...g[0], more: g } : g[0]))
  return (
    <>
      <ToolRail variant="dock" tools={tools} value={tool} onChange={setTool}
        onVariants={(group, el) => setOpen({ group, el })} variantsOpen={open?.group.id}
        end={<ToolRailSlot icon="panel-bottom" label="Timeline" lit={timeline} onClick={() => setTimeline((t) => !t)} />} />
      <Menu aria-label="Tools" anchor={open?.el} placement="top-start" open={!!open} onClose={() => setOpen(null)} onOpenChange={(o) => !o && setOpen(null)}
        onSelect={(row) => { setTool(row.id); setOpen(null) }}
        groups={open ? [open.group.more.map((t) => ({ id: t.id, icon: t.icon, label: t.label, shortcut: t.kbd, check: t.id === tool }))] : []} />
    </>
  )
}
