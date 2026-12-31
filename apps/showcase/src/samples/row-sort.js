import { useRef } from 'react'
import { usePointerSort } from '@kolkrabbi/kol-component'

export function useRowSort(count, onMove) {
  const box = useRef(null)
  const move = (from, to) => { if (to >= 0 && to < count) onMove(from, to) }
  const { drag, startDrag } = usePointerSort(move)
  const grip = (i, label) => ({
    label,
    onPointerDown: (e) => startDrag(e, i, box.current.querySelectorAll('[data-pick-row]')),
    onMove: (by) => move(i, i + by),
    dragging: drag?.from === i,
    drop: drag && drag.over === i && drag.over !== drag.from ? (drag.over > drag.from ? 'after' : 'before') : undefined,
  })
  return { box, grip }
}

export const moved = (list, from, to) => {
  const next = [...list]
  next.splice(to, 0, next.splice(from, 1)[0])
  return next
}
