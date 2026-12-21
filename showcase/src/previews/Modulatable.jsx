import { useEffect, useRef, useState } from 'react'
import { Knob, Modulatable } from '@kolkrabbi/kol-hardware'
import { createTransport } from '@kolkrabbi/kol-hardware/signal'
import { Slider } from '@kolkrabbi/kol-component'

export const stage = 'md'

const clock = createTransport()
clock.play()

function useBus() {
  const bus = useRef({ A: 0, B: 0, C: 0, D: 0 })
  useEffect(() => {
    let raf
    const tick = () => { const t = clock.now(); bus.current.A = (Math.sin(t * 2) + 1) * 50; bus.current.B = (t * 25) % 100; raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return bus
}

export default function ModulatablePreview() {
  const bus = useBus()
  const [gain, setGain] = useState(40)
  return (
    <div className="flex items-end gap-10">
      <Modulatable label="Gain" value={gain} onChange={setGain} bus={bus} clock={clock}>
        <Knob variant="panel" size="lg" />
      </Modulatable>
    </div>
  )
}

export function examples() {
  const bus = useBus()
  const [mix, setMix] = useState(60)
  return (
    <div className="flex items-end gap-10">
      <Modulatable label="Mix" value={mix} onChange={setMix} bus={bus} clock={clock}>
        <Slider variant="panel" className="w-32" />
      </Modulatable>
    </div>
  )
}
