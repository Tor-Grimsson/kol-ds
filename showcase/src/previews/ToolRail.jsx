import { useState } from 'react'
import { ToolRail, ToolRailSlot } from '@kolkrabbi/kol-shell'
import { ButtonSplit } from '@kolkrabbi/kol-component'

export const frame = 400

const TOOLS = [
  { id: 'select', icon: 'pointer', label: 'Select', kbd: 'V' },
  { id: 'move', icon: 'drag-handle', label: 'Move', kbd: 'H' },
  { id: 'rect', icon: 'square', label: 'Rectangle', kbd: 'R' },
  { id: 'ellipse', icon: 'circle', label: 'Ellipse', kbd: 'O' },
  { id: 'text', icon: 'type', label: 'Text', kbd: 'T' },
  { id: 'pen', icon: 'pen', label: 'Pen', kbd: 'P' },
  { id: 'image', icon: 'image', label: 'Image', kbd: 'I' },
  { id: 'effect', icon: 'radial-star', label: 'Effect', kbd: 'E' },
]

export const variants = ['default', 'dock']

export default function ToolRailPreview({ variant = 'default' }) {
  if (variant === 'dock') return (
    <div className="flex flex-col items-start gap-6">
      <ToolRail variant="dock" value="select" onVariants={() => {}}
        tools={[{ id: 'select', icon: 'pointer', label: 'Select', kbd: 'V', more: [{ id: 'select', icon: 'pointer', label: 'Select' }] }, { id: 'pen', icon: 'pen', label: 'Pen', kbd: 'P' }, { divider: true }, { id: 'hand', icon: 'hand', label: 'Hand', kbd: 'H' }]}
        end={<ToolRailSlot icon="panel-bottom" label="Timeline" lit />} />
      <div className="flex items-center gap-2" data-slot-row>
        <ButtonSplit iconOnly="play" variant="action" iconSize={18} filled aria-label="Present" tooltip="Present" onClick={() => {}} items={[{ label: 'Present' }]} />
        <ToolRailSlot filled variant="action" icon="wave" iconSize={18} label="Main menu" />
        <span className="flex gap-px">
          <ToolRailSlot filled variant="action" join="right" icon="chevron-left" iconSize={12} label="Previous" />
          <ToolRailSlot filled variant="action" join="left" icon="chevron-right" iconSize={12} label="Next" />
        </span>
      </div>
    </div>
  )
  const [tool, setTool] = useState('select')
  return (
    <div className="flex flex-wrap items-start gap-8">
      <ToolRail tools={TOOLS} value={tool} onChange={setTool} />
    </div>
  )
}

export function examples({ variant = 'default' }) {
  const [tool, setTool] = useState('select')
  if (variant === 'dock') return null
  return (
    <div className="flex flex-wrap items-start gap-8">
      <ToolRail tools={TOOLS} value={tool} onChange={setTool} surface="glass-dark" />
      <ToolRail tools={TOOLS} value={tool} onChange={setTool} surface="glass-light" />
    </div>
  )
}
