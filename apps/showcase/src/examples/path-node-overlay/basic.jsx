import { useCallback, useRef, useState } from 'react'
import { PathNodeOverlay, pathD } from '@kolkrabbi/kol-component'

export const height = 384

const VIEW_W = 1080
const VIEW_H = 608

const LEAF = {
  id: 'leaf', x: 340, y: 120, w: 400, h: 368, closed: true,
  nodes: [
    { x: 200, y: 0, in: { x: 40, y: 40 }, out: { x: 360, y: 40 } },
    { x: 400, y: 184, in: null, out: null },
    { x: 200, y: 368, in: { x: 360, y: 328 }, out: { x: 40, y: 328 } },
    { x: 0, y: 184, in: null, out: null },
  ],
}

export default function PathNodeOverlayBasic() {
  const stage = useRef(null)
  const [layer, setLayer] = useState(LEAF)
  const toVirtual = useCallback((cx, cy) => {
    const r = stage.current.getBoundingClientRect()
    return { vx: ((cx - r.left) / r.width) * VIEW_W, vy: ((cy - r.top) / r.height) * VIEW_H }
  }, [])
  const updateLayer = useCallback((_, patch) => setLayer((l) => ({ ...l, ...patch })), [])
  const none = useCallback(() => {}, [])
  return (
    <div ref={stage} className="relative aspect-[1080/608] w-full max-w-md overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="absolute inset-0 size-full">
        <path transform={`translate(${layer.x} ${layer.y})`} d={pathD(layer.nodes, layer.closed)} fill="var(--kol-ui-field-strong)" stroke="var(--kol-fg-emphasis)" strokeWidth={2} />
      </svg>
      <PathNodeOverlay layer={layer} viewW={VIEW_W} viewH={VIEW_H} toVirtual={toVirtual} updateLayer={updateLayer}
        beginTransaction={none} commitTransaction={none} onExit={none} />
    </div>
  )
}
