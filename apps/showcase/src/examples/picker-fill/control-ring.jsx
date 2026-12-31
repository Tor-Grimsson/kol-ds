import { useState } from 'react'
import { ObjectControlGradient } from '@kolkrabbi/kol-component'

export const title = 'A ring'
export const text = 'A centre, a radius and an angle, for a fill with no stops. Hold or hover a handle to read its value.'

export default function Example() {
  const [ring, setRing] = useState({ x: 0.5, y: 0.5, radius: 0.4, angle: -30 })
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <div className="relative" style={{ width: 240, height: 240, background: `conic-gradient(from ${ring.angle + 90}deg at ${ring.x * 100}% ${ring.y * 100}%, #1F3A5F, #D65D0E, #1F3A5F)` }}>
        <ObjectControlGradient kind="ring" ring={ring} onRing={setRing} />
      </div>
      <code className="kol-mono-12 text-oq-64">{JSON.stringify(ring)}</code>
    </div>
  )
}
