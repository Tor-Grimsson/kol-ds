import { useState } from 'react'
import { Button, SplitToolButton } from '@kolkrabbi/kol-component'

export const stage = 'hug'

const SHAPES = [
  { id: 'rectangle', label: 'Rectangle', icon: 'rectangle', shortcut: 'R' },
  { id: 'circle', label: 'Circle', icon: 'circle', shortcut: 'O' },
  { id: 'triangle', label: 'Triangle', icon: 'triangle' },
]

export const sizes = ['md', 'xs', 'sm', 'lg']

const ROTATE = [
  { id: 'rotate-left', label: 'Rotate 90° left', icon: 'rotate-left', shortcut: '⇧L', disabled: true },
  { id: 'rotate-right', label: 'Rotate 90° right', icon: 'rotate-right', shortcut: '⇧V', disabled: true },
  { id: 'flip-h', label: 'Flip horizontal', icon: 'flip-horizontal', disabled: true },
  { id: 'flip-v', label: 'Flip vertical', icon: 'flip-vertical', disabled: true },
]

export default function SplitToolButtonPreview({ size = 'md' }) {
  const [tool, setTool] = useState('select')
  const [shape, setShape] = useState('rectangle')
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="inline-flex items-center gap-1">
        <Button
          tone="ghost"
          quiet
          size={size}
          iconOnly="pointer"
          pressed={tool === 'select'}
          onClick={() => setTool('select')}
          aria-label="Select"
          title="Select (V)"
        />
        <Button
          tone="ghost"
          quiet
          size={size}
          iconOnly="type"
          pressed={tool === 'text'}
          onClick={() => setTool('text')}
          aria-label="Text"
          title="Text (T)"
        />
        <SplitToolButton
          size={size}
          variants={SHAPES}
          value={shape}
          lastPicked={shape}
          active={tool === 'shape'}
          onChange={(id) => {
            setShape(id)
            setTool('shape')
          }}
        />
      </div>
      <span className="kol-helper-10 text-meta">
        tool: {tool} · shape: {shape}
      </span>
    </div>
  )
}

export function examples({ size = 'md' }) {
  return <SplitToolButton size={size} variants={ROTATE} onTrigger={() => {}} disabled aria-label="Rotate" />
}
