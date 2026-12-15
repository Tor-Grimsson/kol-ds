import { useEffect, useRef, useState } from 'react'

const FIT_STYLE = (scale, ih) => ({ transform: `scale(${scale})`, transformOrigin: 'top center', marginBottom: -ih * (1 - scale) })

export default function Fit({ children, height = true }) {
  const box = useRef(null)
  const inner = useRef(null)
  const [{ scale, ih }, setFit] = useState({ scale: 1, ih: 0 })
  useEffect(() => {
    const measure = () => {
      if (!box.current || !inner.current) return
      const bw = box.current.clientWidth
      const bh = box.current.clientHeight
      const iw = inner.current.scrollWidth
      const ih = inner.current.scrollHeight
      setFit({ scale: Math.min(1, bw / (iw || 1), height ? bh / (ih || 1) : 1), ih })
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (box.current) ro.observe(box.current)
    if (inner.current) ro.observe(inner.current)
    return () => ro.disconnect()
  }, [height])
  return (
    <div ref={box} className="flex h-full w-full items-center justify-center overflow-hidden">
      <div ref={inner} className="flex min-w-full shrink-0 justify-center" style={scale < 1 ? FIT_STYLE(scale, ih) : undefined}>{children}</div>
    </div>
  )
}
