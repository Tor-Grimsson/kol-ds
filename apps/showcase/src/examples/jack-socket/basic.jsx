import { useRef, useState } from 'react'
import { JackSocket, PatchCableOverlay } from '@kolkrabbi/kol-hardware'

const OUT = { x: 64, y: 72 }
const INS = [{ id: 'cv', label: 'CV', x: 260, y: 40 }, { id: 'gate', label: 'Gate', x: 260, y: 104 }]
const NEAR = 24

export default function JackSocketBasic() {
  const box = useRef(null)
  const [hand, setHand] = useState(null)
  const [patched, setPatched] = useState(['cv'])
  const at = (e) => { const r = box.current.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }
  const drop = (e) => {
    const p = at(e)
    const hit = INS.find((j) => Math.hypot(j.x - p.x, j.y - p.y) < NEAR)
    if (hit) setPatched((on) => (on.includes(hit.id) ? on.filter((id) => id !== hit.id) : [...on, hit.id]))
    setHand(null)
  }
  const place = (j) => ({ position: 'absolute', left: j.x, top: j.y, transform: 'translate(-50%, -50%)' })
  return (
    <div ref={box} className="relative h-36 w-80 touch-none rounded-(--kol-radius-8) bg-ui-field"
      onPointerMove={(e) => hand && setHand(at(e))} onPointerUp={(e) => hand && drop(e)} onPointerLeave={() => setHand(null)}>
      <div style={place(OUT)}><JackSocket type="out" active={patched.length > 0} pending={!!hand} title="Drag to an input" onPointerDown={(e) => setHand(at(e))} /></div>
      {INS.map((j) => <div key={j.id} style={place(j)}><JackSocket type="in" label={j.label} active={patched.includes(j.id)} dimPending={!!hand} /></div>)}
      <PatchCableOverlay cables={INS.filter((j) => patched.includes(j.id)).map((j) => ({ from: OUT, to: j }))} pending={hand && { from: OUT, to: hand }} />
    </div>
  )
}
