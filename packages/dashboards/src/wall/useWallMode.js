import { useEffect, useState } from 'react'

const SHIFT = [[0, 0], [3, 0], [3, 3], [0, 3], [-3, 3], [-3, 0], [-3, -3], [0, -3]]
const SHIFT_EVERY = 3 * 60 * 1000
const POINTER_IDLE = 3000

export default function useWallMode(on, ref, now) {
  const [pointer, setPointer] = useState(true)
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!on) return undefined
    let lock = null
    let live = true
    const take = () => {
      if (document.visibilityState !== 'visible' || !navigator.wakeLock) return
      navigator.wakeLock.request('screen').then((l) => { if (live) lock = l; else l.release() }).catch(() => {})
    }
    take()
    document.addEventListener('visibilitychange', take)
    return () => { live = false; document.removeEventListener('visibilitychange', take); lock?.release?.().catch?.(() => {}) }
  }, [on])

  useEffect(() => {
    if (!on) { setPointer(true); return undefined }
    let t
    const wake = () => { setPointer(true); clearTimeout(t); t = setTimeout(() => setPointer(false), POINTER_IDLE) }
    wake()
    window.addEventListener('pointermove', wake)
    return () => { clearTimeout(t); window.removeEventListener('pointermove', wake) }
  }, [on])

  useEffect(() => {
    if (!on) { setStep(0); return undefined }
    const i = setInterval(() => setStep((s) => s + 1), SHIFT_EVERY)
    return () => clearInterval(i)
  }, [on])

  useEffect(() => {
    const el = ref.current
    if (!el || typeof document === 'undefined') return
    if (on && document.fullscreenElement !== el && el.requestFullscreen) el.requestFullscreen().catch(() => {})
    if (!on && document.fullscreenElement === el) document.exitFullscreen().catch(() => {})
  }, [on, ref])

  const h = now.getHours()
  return { pointer, dim: on && (h >= 20 || h < 7), shift: on ? SHIFT[step % SHIFT.length] : SHIFT[0], step }
}
