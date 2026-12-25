import { useRef } from 'react'
import Button from '../atoms/Button.jsx'
import ControlGroup from '../molecules/ControlGroup.jsx'
import ControlSlider from '../molecules/ControlSlider.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'

/**
 * WindowNavigator — The editor's Navigator window. the editor's Navigator window (from kol-fxr's `shell/windows/WindowNavigator.jsx`,
 * plan-2026-12-08-ds-owns-the-ui 3.2): the zoom row (out, the zoom 10 to 800 %, in) over the whole frame as a thumbnail in
 * a 200 stage, the canvas fill behind it, the visible viewport as a rectangle in the accent; dragging the rectangle pans.
 *
 *   zoom          the zoom, a percent
 *   onZoomBy(f)   zoom by factor f about the canvas centre (out 0.8, in 1.25, the slider next / zoom)
 *   src           the frame's thumbnail (an image URL), or null
 *   ratio         the frame's width over its height
 *   fill          the canvas fill behind the thumbnail (a CSS colour)
 *   view          the visible part as fractions of the frame `{ x, y, w, h }`, or null
 *   onPan(dx, dy) a drag of the rectangle, in fractions of the frame's width
 */
export default function WindowNavigator({ zoom = 100, onZoomBy, src, ratio = 1, fill = 'transparent', view, onPan, onClose }) {
  const box = useRef(null)
  const onDown = (e) => {
    e.preventDefault()
    let last = { x: e.clientX, y: e.clientY }
    const move = (ev) => {
      const bw = box.current?.getBoundingClientRect().width
      if (!bw) return
      const dx = (ev.clientX - last.x) / bw, dy = (ev.clientY - last.y) / bw
      last = { x: ev.clientX, y: ev.clientY }
      onPan?.(dx, dy)
    }
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }
  return (
    <PopoverPanel variant="window" title="Navigator" name="navigator" onClose={onClose}>
      <div className="flex items-center gap-1">
        <Button iconOnly="minus" aria-label="Zoom out" onClick={() => onZoomBy?.(0.8)} />
        <ControlGroup className="min-w-0 flex-1" aria-label="Zoom" min={10} max={800} step={1} value={Math.min(800, Math.max(10, zoom))} formatValue={(v) => `${v}%`} onChange={(next) => onZoomBy?.(next / zoom)} readout="text"><ControlSlider /></ControlGroup>
        <Button iconOnly="plus" aria-label="Zoom in" onClick={() => onZoomBy?.(1.25)} />
      </div>
      <div className="flex h-50 items-center justify-center">
        <div ref={box} className="relative overflow-hidden rounded-(--kol-radius-4) ring-1 ring-ui-line" data-navigator-frame
          style={{ aspectRatio: ratio, width: `min(100%, ${Math.round(200 * ratio)}px)`, background: fill }}>
          {src && <img src={src} alt="" className="block h-full w-full" draggable={false} />}
          {view && (
            <div role="presentation" onPointerDown={onDown} data-navigator-view
              className="absolute cursor-grab bg-(--kol-accent-tint-soft) outline-[1.5px] outline-accent-primary outline-solid active:cursor-grabbing"
              style={{ left: `${view.x * 100}%`, top: `${view.y * 100}%`, width: `${view.w * 100}%`, height: `${view.h * 100}%` }} />
          )}
        </div>
      </div>
    </PopoverPanel>
  )
}
