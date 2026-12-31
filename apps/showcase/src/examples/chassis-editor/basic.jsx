import { useState } from 'react'
import { ChassisEditor, LeftRail } from '@kolkrabbi/kol-component'
import { EditorRightRail, ToolRail } from '@kolkrabbi/kol-shell'

export const title = 'The frame alone'
export const text = 'The same frame with three slots filled and nothing else.'
export const height = 480
export const fill = true

const LAYERS = [{ id: 'picture', icon: 'image', label: 'Picture' }, { id: 'ground', icon: 'frame', label: 'Ground' }]
const TOOLS = [{ id: 'select', icon: 'pointer-node', label: 'Select', kbd: 'V' }, { id: 'hand', icon: 'hand', label: 'Hand', kbd: 'H' }, { id: 'text', icon: 'font', label: 'Text', kbd: 'T' }]

export default function Example() {
  const [tool, setTool] = useState('select')
  const [layer, setLayer] = useState('picture')
  return (
    <div className="h-[478px] w-full">
      <ChassisEditor docked height="100%" railKeys={false} toolbar={<ToolRail tools={TOOLS} value={tool} onChange={setTool} />}
        left={<LeftRail file="Harbour" place="Files" layers={LAYERS.map((l) => ({ ...l, depth: 0, selected: l.id === layer, onClick: () => setLayer(l.id) }))} />}
        right={<EditorRightRail title={LAYERS.find((l) => l.id === layer).label} />}>
        <div className="flex h-full items-center justify-center p-8"><img src="/samples/photos/tt-01.jpg" alt="Harbour" className="max-h-full object-contain" /></div>
      </ChassisEditor>
    </div>
  )
}
