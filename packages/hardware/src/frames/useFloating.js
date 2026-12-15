
import { useCallback, useRef, useState } from 'react'

export const FLOATING_MIN_SCALE = 0.35
export const FLOATING_MAX_SCALE = 2.5

export function useFloating(initial) {
  const [box, setBox] = useState(initial)
  const boxRef = useRef(box)
  boxRef.current = box

  const gesture = useCallback((e, onDelta) => {
    if (e.button !== 0) return
    const cursor = getComputedStyle(e.target).cursor
    if (cursor !== 'auto' && cursor !== 'default' && cursor !== 'grab' && cursor !== 'nwse-resize') return
    e.preventDefault()
    e.stopPropagation()
    const px = e.clientX
    const py = e.clientY
    const start = boxRef.current
    const move = (ev) => setBox(onDelta(start, ev.clientX - px, ev.clientY - py))
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }, [])

  const onDrag = useCallback((e) => {
    gesture(e, (start, dx, dy) => ({ ...start, x: start.x + dx, y: start.y + dy }))
  }, [gesture])

  const onResize = useCallback((e) => {
    gesture(e, (start, dx, dy) => {
      const d = Math.abs(dx) > Math.abs(dy) ? dx : dy
      return { ...start, scale: Math.min(FLOATING_MAX_SCALE, Math.max(FLOATING_MIN_SCALE, start.scale + d / 400)) }
    })
  }, [gesture])

  return { box, onDrag, onResize, setBox }
}
