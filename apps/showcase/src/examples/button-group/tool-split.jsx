import { useState } from 'react'
import { ToolSplit } from '@kolkrabbi/kol-component'

export const title = 'ToolSplit'
export const text = 'For a tool in a dock: the icon picks the tool, the chevron its options.'

const SHAPES = [
  { label: 'Rectangle', icon: 'square', shortcut: 'R' },
  { label: 'Ellipse', icon: 'circle', shortcut: 'O' },
  { label: 'Line', icon: 'minus', shortcut: 'L' },
]

export default function Example() {
  const [tool, setTool] = useState(SHAPES[0])
  const [on, setOn] = useState(true)
  return (
    <ToolSplit icon={tool.icon} label={tool.label} shortcut={tool.shortcut} pressed={on} onClick={() => setOn(!on)}
      items={SHAPES.map((s) => ({ ...s, onPress: () => { setTool(s); setOn(true) } }))} />
  )
}
