import { useRef, useState } from 'react'
import { ResizableHandle } from '@kolkrabbi/kol-component'

export const title = 'On one edge'
export const text = 'Outside a group it sits on the edge of one thing and reports the drag in pixels; you keep the size. Its line shows when the pointer comes near.'

export default function Example() {
  const [width, setWidth] = useState(200)
  const from = useRef(200)
  return (
    <div className="flex h-56 w-full max-w-md overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08 kol-ui-body">
      <div className="flex shrink-0 items-center justify-center bg-ui-field text-emphasis" style={{ width }}>Layers</div>
      <ResizableHandle axis="x" onDrag={(d) => setWidth(Math.min(320, Math.max(120, from.current + d)))} onEnd={() => setWidth((w) => (from.current = w))} />
      <div className="flex flex-1 items-center justify-center text-emphasis">Canvas</div>
    </div>
  )
}
