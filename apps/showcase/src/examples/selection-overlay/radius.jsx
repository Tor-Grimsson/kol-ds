import { useRef, useState } from 'react'
import { SelectionOverlay } from '@kolkrabbi/kol-component'
import { PAN, ZoomStage } from '../../samples/zoom-stage.jsx'

export const title = 'Radius'
export const text = 'With `radius`, a round handle stands inside each corner. Drag one to round all four corners; hold Alt to round that corner alone. The drag is your own code: it reads `data-handle` and passes `radius` and `radiusActive` back.'
export const height = 560

const BOX = { x: 20.4, y: 16.7, w: 110.3, h: 95.6 }
const ORDER = ['NW', 'NE', 'SE', 'SW']

export default function Example() {
  const [radius, setRadius] = useState([10, 10, 10, 10])
  const [active, setActive] = useState()
  const drag = useRef(null)

  const down = (zoom) => (e) => {
    const name = e.target.closest('[data-handle]')?.getAttribute('data-handle')
    if (!name?.startsWith('RAD-')) return
    const stage = e.currentTarget.closest('[data-stage]').getBoundingClientRect()
    drag.current = { corner: name.slice(4), zoom, left: stage.left + PAN.x, top: stage.top + PAN.y }
    e.currentTarget.setPointerCapture(e.pointerId)
    setActive(e.altKey ? drag.current.corner : 'all')
  }
  const move = (e) => {
    const d = drag.current
    if (!d) return
    const vx = (e.clientX - d.left) / d.zoom - BOX.x
    const vy = (e.clientY - d.top) / d.zoom - BOX.y
    const inX = d.corner.endsWith('E') ? BOX.w - vx : vx
    const inY = d.corner.startsWith('S') ? BOX.h - vy : vy
    const next = Math.round(Math.max(0, Math.min((inX + inY) / 2, Math.min(BOX.w, BOX.h) / 2)))
    setActive(e.altKey ? d.corner : 'all')
    setRadius((r) => (e.altKey ? r.map((v, i) => (ORDER[i] === d.corner ? next : v)) : [next, next, next, next]))
  }
  const up = () => {
    drag.current = null
    setActive(undefined)
  }

  return (
    <ZoomStage start={2.5}>
      {(zoom) => (
        <div onPointerDown={down(zoom)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <div className="absolute bg-fg-08" style={{ left: BOX.x, top: BOX.y, width: BOX.w, height: BOX.h, borderRadius: radius.map((r) => `${r}px`).join(' ') }} />
          <SelectionOverlay variant="corners" box={BOX} scale={zoom} radius={radius} radiusActive={active} />
        </div>
      )}
    </ZoomStage>
  )
}
