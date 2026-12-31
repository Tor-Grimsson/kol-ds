import { useState } from 'react'
import { ObjectControlGradient } from '@kolkrabbi/kol-component'

export const title = 'A point'
export const text = 'An origin alone, for a fill that only has a middle.'

export default function Example() {
  const [point, setPoint] = useState({ x: 0.4, y: 0.6 })
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <div className="relative" style={{ width: 240, height: 240, background: `repeating-radial-gradient(circle at ${point.x * 100}% ${point.y * 100}%, #1F3A5F 0 8px, #D65D0E 8px 16px)` }}>
        <ObjectControlGradient kind="point" point={point} onPoint={setPoint} />
      </div>
      <code className="kol-mono-12 text-oq-64">{JSON.stringify(point)}</code>
    </div>
  )
}
