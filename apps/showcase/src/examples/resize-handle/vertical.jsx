import { useRef, useState } from 'react'
import { ResizeHandle } from '@kolkrabbi/kol-component'

export const title = 'Up and down'
export const text = 'With `axis="y"` it sits on the bottom edge and changes the height.'

export default function ResizeHandleVertical() {
  const [height, setHeight] = useState(140)
  const from = useRef(140)
  return (
    <div className="relative flex w-full max-w-md items-center justify-center rounded-[var(--kol-radius-12)] bg-ui-field kol-ui-body text-emphasis" style={{ height }}>
      Timeline
      <ResizeHandle axis="y" onDrag={(d) => setHeight(Math.min(240, Math.max(80, from.current + d)))} onEnd={() => setHeight((h) => (from.current = h))} />
    </div>
  )
}
