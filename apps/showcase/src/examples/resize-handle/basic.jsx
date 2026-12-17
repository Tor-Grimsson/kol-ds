import { useRef, useState } from 'react'
import { ResizeHandle } from '@kolkrabbi/kol-component'

export default function ResizeHandleBasic() {
  const [width, setWidth] = useState(200)
  const from = useRef(200)
  return (
    <div className="flex h-56 w-full max-w-md overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08 kol-ui-body">
      <div className="flex shrink-0 items-center justify-center bg-ui-field text-emphasis" style={{ width }}>Layers</div>
      <ResizeHandle axis="x" onDrag={(d) => setWidth(Math.min(320, Math.max(120, from.current + d)))} onEnd={() => setWidth((w) => (from.current = w))} />
      <div className="flex flex-1 items-center justify-center text-emphasis">Canvas</div>
    </div>
  )
}
