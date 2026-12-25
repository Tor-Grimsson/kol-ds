import { useEffect, useRef } from 'react'

export function useTick(fn, ms, on) {
  const f = useRef(fn)
  f.current = fn
  useEffect(() => {
    if (!on) return undefined
    let acc = 0
    let last = null
    let id = requestAnimationFrame(function frame(now) {
      if (last !== null) {
        acc += now - last
        if (acc >= ms) {
          acc = Math.min(acc - ms, ms)
          f.current()
        }
      }
      last = now
      id = requestAnimationFrame(frame)
    })
    return () => cancelAnimationFrame(id)
  }, [ms, on])
}
