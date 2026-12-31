import { useCallback, useState } from 'react'
import { PathNodeOverlay, SelectionOverlay, pathD } from '@kolkrabbi/kol-component'
import { PHOTOS } from '../../samples/photos.js'

export const title = 'Every mark on a canvas'
export const text = 'Lines a moved box snaps to, the distance between two boxes, the box of a drag to select, a path being drawn, and two paths with their points.'
export const height = 480

const W = 640
const H = 400
const A = { x: 40, y: 40, w: 120, h: 80 }
const B = { x: 260, y: 40, w: 120, h: 80 }
const DRAWING = {
  nodes: [{ x: 40, y: 340, in: null, out: { x: 70, y: 270 } }, { x: 150, y: 290, in: { x: 110, y: 270 }, out: { x: 190, y: 310 } }],
  cursor: { x: 240, y: 350 },
}
const PATHS = [
  { id: 'hill', x: 430, y: 50, w: 160, h: 90, nodes: [{ x: 0, y: 90, in: null, out: null }, { x: 80, y: 0, in: { x: 40, y: 0 }, out: { x: 120, y: 0 } }, { x: 160, y: 90, in: null, out: null }] },
  { id: 'wave', x: 430, y: 200, w: 160, h: 60, nodes: [{ x: 0, y: 30, in: null, out: { x: 30, y: -20 } }, { x: 80, y: 30, in: { x: 50, y: 80 }, out: { x: 110, y: -20 } }, { x: 160, y: 30, in: { x: 130, y: 80 }, out: null }] },
]
const none = () => {}

export default function Example() {
  const [paths, setPaths] = useState(PATHS)
  const [stage, setStage] = useState(null)
  const toVirtual = useCallback((cx, cy) => {
    const r = stage.getBoundingClientRect()
    return { vx: cx - r.left, vy: cy - r.top }
  }, [stage])
  const update = useCallback((id, patch) => setPaths((all) => all.map((p) => (p.id === id ? { ...p, ...patch } : p))), [])
  return (
    <div ref={setStage} className="relative shrink-0 overflow-hidden" style={{ width: W, height: H }}>
      <img src={PHOTOS[1].src} alt="" className="absolute inset-0 size-full object-cover brightness-50" />
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full">
        {paths.map((p) => <path key={p.id} transform={`translate(${p.x} ${p.y})`} d={pathD(p.nodes, false)} fill="none" stroke="var(--kol-accent-primary)" strokeWidth={1.5} />)}
      </svg>
      <SelectionOverlay variant="corners" box={A} />
      <SelectionOverlay variant="corners" box={B} showHandles={false} showLabel={false} />
      <SelectionOverlay variant="distance" box={A} to={B} />
      <SelectionOverlay variant="snap" box={{ x: A.x, y: A.y }} />
      <SelectionOverlay variant="area" box={{ x: 270, y: 180, w: 120, h: 130 }} />
      <PathNodeOverlay drawing={DRAWING} viewW={W} viewH={H} />
      <PathNodeOverlay layers={paths} pointMark="auto" handleMark="diamond" viewW={W} viewH={H} toVirtual={toVirtual} updateLayer={update}
        beginTransaction={none} commitTransaction={none} onExit={none} />
    </div>
  )
}
