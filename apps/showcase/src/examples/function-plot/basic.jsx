import { useEffect, useState } from 'react'
import { FunctionPlot } from '@kolkrabbi/kol-component'

export default function FunctionPlotBasic() {
  const [u, setU] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setU(0.3); return }
    let raf = 0
    const t0 = performance.now()
    const tick = (t) => { setU(((t - t0) / 4000) % 1); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <div className="w-full">
      <FunctionPlot fn={(x) => Math.sin(x * Math.PI * 2)} cursor={u} height={224} />
    </div>
  )
}
