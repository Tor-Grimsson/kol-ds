import { useState } from 'react'
import { ButtonSplit } from '@kolkrabbi/kol-component'

export const title = 'Split icon button'
export const text = 'For a tool in a dock: the icon picks the tool, the arrow its options.'

const SHAPES = [
  { label: 'Rectangle', icon: 'square', shortcut: 'R' },
  { label: 'Ellipse', icon: 'circle', shortcut: 'O' },
  { label: 'Line', icon: 'minus', shortcut: 'L' },
]

export default function ButtonGroupSplitIcon() {
  const [tool, setTool] = useState(SHAPES[0])
  const [on, setOn] = useState(true)
  return (
    <ButtonSplit iconOnly={tool.icon} aria-label={tool.label} tooltip={tool.label} shortcut={tool.shortcut} pressed={on} onClick={() => setOn(!on)}
      items={SHAPES.map((s) => ({ ...s, onPress: () => { setTool(s); setOn(true) } }))} />
  )
}
