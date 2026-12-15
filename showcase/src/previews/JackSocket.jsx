import { useRef, useEffect, useState } from 'react'
import { JackSocket } from '@kolkrabbi/kol-hardware'

export const stage = 'md'
const ROW = { display: 'flex', alignItems: 'center', gap: 16 }

export const sizes = ['md', 'sm']

export default function JackSocketPreview({ size = 'md' }) {
  return <JackSocket size={size} type="out" label="out" />
}

export function examples({ size = 'md' }) {
  const sig = useRef({ type: 'scalar', value: 0 })
  const ring = useRef(null)
  const [ringPx, setRingPx] = useState(null)
  useEffect(() => { setRingPx(ring.current?.getBoundingClientRect().width ?? null) }, [])
  useEffect(() => {
    let raf, t = 0
    const tick = () => { t += 0.03; sig.current = { type: 'scalar', value: 50 + 50 * Math.sin(t) }; raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <div style={ROW}>
      <JackSocket size={size} type="out" label="out" active />
      <JackSocket size={size} type="out" label="out" pending />
      <JackSocket size={size} type="in" label="in" color="#4ade80" />
      <JackSocket size={size} type="in" label="in" color="#4ade80" dimPending />
      <JackSocket size={size} type="in" label="cv" color="#497DA2" active />
      <JackSocket size={size} type="out" label="sig" active signalRef={sig} ringRef={ring} />
      <span className="kol-helper-8 text-fg-32" data-ring-px={ringPx}>{ringPx ? `ring ${ringPx}px` : ''}</span>
    </div>
  )
}
