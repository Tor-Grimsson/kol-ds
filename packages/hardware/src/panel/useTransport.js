import { useEffect, useState, useSyncExternalStore } from 'react'

const never = () => () => {}

export function useTransport(transport) {
  return useSyncExternalStore(transport ? transport.subscribe : never, () => transport?.state, () => transport?.state)
}

export function useTransportPlaying(transport) {
  return useSyncExternalStore(transport ? transport.subscribe : never, () => !!transport?.playing, () => !!transport?.playing)
}

export function useTransportNow(transport, { fps = 30, enabled = true } = {}) {
  const [now, setNow] = useState(() => transport?.now() ?? 0)
  useEffect(() => {
    if (!transport || !enabled) return undefined
    let raf
    let last = 0
    const gap = 1000 / fps
    const tick = (ts) => {
      if (ts - last > gap) { last = ts; setNow(transport.now()) }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [transport, fps, enabled])
  return now
}
