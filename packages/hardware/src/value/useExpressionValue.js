import { useCallback, useEffect, useRef, useState } from 'react'
import { compileExpression, isExpression } from '../signal/expression.js'

const busOf = (bus) => (bus && typeof bus === 'object' && 'current' in bus ? bus.current : bus) ?? {}
const secondsOf = (clock, t0) => (typeof clock === 'function' ? clock() : clock?.now ? clock.now() : performance.now() / 1000 - t0)

export default function useExpressionValue({ onChange, min = 0, max = 100, bus, clock, initial = null }) {
  const [expr, setExpr] = useState(initial)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const rafRef = useRef(null)
  const frameRef = useRef(0)

  useEffect(() => {
    if (!expr) { frameRef.current = 0; return undefined }
    const { ok, fn } = compileExpression(expr, { bus: Object.keys(busOf(bus)) })
    if (!ok) { setExpr(null); return undefined }
    frameRef.current = 0
    const t0 = performance.now() / 1000
    const tick = () => {
      const f = frameRef.current++
      try {
        const raw = fn(secondsOf(clock, t0), f, min, max, busOf(bus))
        onChangeRef.current?.(Math.max(min, Math.min(max, Math.round(raw))))
      } catch {   }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [expr, min, max, bus, clock])

  const commit = useCallback((draft) => {
    const trimmed = String(draft ?? '').trim()
    if (!trimmed) { setExpr(null); return }
    const n = parseFloat(trimmed)
    if (!isNaN(n) && !isExpression(trimmed)) { setExpr(null); onChangeRef.current?.(Math.round(n)) } else setExpr(trimmed)
  }, [])

  return { expr, commit, isAnimating: expr !== null }
}
