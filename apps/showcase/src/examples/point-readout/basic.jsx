import { useState } from 'react'
import { PointReadout } from '@kolkrabbi/kol-component'

export const fill = true

export default function Example() {
  const [at, setAt] = useState(null)
  const read = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const part = (n) => Math.round(Math.min(1, Math.max(0, n)) * 100)
    setAt({ x: e.clientX, y: e.clientY, rows: [['Width', part((e.clientX - box.left) / box.width)], ['Weight', part(1 - (e.clientY - box.top) / box.height)]] })
  }
  const clear = () => setAt(null)
  return (
    <div className="flex w-full touch-none items-center justify-center" onPointerDown={read} onPointerMove={read} onPointerLeave={clear} onPointerCancel={clear}>
      <span className="kol-ui-help text-oq-64">Move over this area to read its values.</span>
      <PointReadout at={at} rows={at?.rows} />
    </div>
  )
}
