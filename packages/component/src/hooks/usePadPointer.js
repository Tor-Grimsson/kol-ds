import { useRef } from 'react'

/**
 * usePadPointer: a press, and every move while held, as a place on a pad. Spread what it returns on the pad's element.
 * `onPoint(x, y)`: 0 to 1 from the pad's top left; under 0 or over 1 while the pointer is outside it.
 */
export default function usePadPointer(onPoint) {
  const ref = useRef(null)
  const send = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (rect) onPoint((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height)
  }
  return {
    ref,
    onPointerDown: (e) => { e.target.setPointerCapture?.(e.pointerId); send(e) },
    onPointerMove: (e) => { if (e.buttons !== 0) send(e) },
  }
}
