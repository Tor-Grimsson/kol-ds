import { useState } from 'react'
import { IconToggle } from '@kolkrabbi/kol-component'

export const variants = ['default', 'danger', 'accent']
export const sizes = ['sm', 'md', 'xs', '2xs']

export default function IconTogglePreview({ variant = 'default', size = 'sm' }) {
  const [frame, setFrame] = useState(true)
  return <IconToggle icon="crop" label="Frame" title="Frame (F)" pressed={frame} onChange={setFrame} size={size} tone={variant} />
}

export function examples({ variant = 'default', size = 'sm' }) {
  const [grid, setGrid] = useState(false)
  const [lock, setLock] = useState(true)
  return (
    <div className="flex items-center gap-3">
      <IconToggle icon="grid" label="Grid" title="Grid (G)" pressed={grid} onChange={setGrid} size={size} tone={variant} />
      <IconToggle icon="unlock" iconOn="lock" label="Lock" title="Lock the view (L)" pressed={lock} onChange={setLock} size={size} tone={variant === 'default' ? 'danger' : variant} />
    </div>
  )
}

export function Card() {
  const [on, setOn] = useState(true)
  return <IconToggle icon="unlock" iconOn="lock" label="Lock" pressed={on} onChange={setOn} tone="danger" />
}
