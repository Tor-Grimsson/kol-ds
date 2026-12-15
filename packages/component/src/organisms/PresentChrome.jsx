import { useEffect, useRef, useState } from 'react'

const nn = (i) => String(i + 1).padStart(2, '0')

export default function PresentChrome({ deck, start = 0, onExit, renderThumb }) {
  const { slides } = deck
  const last = slides.length - 1
  const [index, setIndex] = useState(() => Math.min(Math.max(start, 0), last))
  const [notes, setNotes] = useState(false)
  const root = useRef(null)
  const at = useRef(index)
  at.current = index
  const ended = useRef(false)
  const exit = useRef(null)
  exit.current = (i) => { if (!ended.current) { ended.current = true; onExit?.(i) } }

  useEffect(() => {
    const el = root.current
    el.focus()
    let entered = false
    const onChange = () => {
      if (document.fullscreenElement === el) entered = true
      else if (entered) { entered = false; exit.current(at.current) }
    }
    document.addEventListener('fullscreenchange', onChange)
    el.requestFullscreen?.().catch(() => {   })
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      if (document.fullscreenElement === el) document.exitFullscreen().catch(() => {})
    }
  }, [])

  useEffect(() => {
    const step = (d) => setIndex((i) => Math.min(Math.max(i + d, 0), last))
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); step(1) }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) }
      else if (e.key === 'Home') { e.preventDefault(); setIndex(0) }
      else if (e.key === 'End') { e.preventDefault(); setIndex(last) }
      else if (e.key === 'n' || e.key === 'N') setNotes((v) => !v)
      else if (e.key === 'Escape') { e.preventDefault(); exit.current(at.current) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [last])

  const slide = slides[index]
  const next = slides[index + 1]
  return (
    <div ref={root} tabIndex={-1} data-theme="dark" data-present={index}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black outline-none select-none cursor-pointer"
      onClick={() => setIndex((i) => Math.min(i + 1, last))}>
      {!notes ? (
        <div className="w-[min(100vw,calc(100vh*16/9))]">{slide && renderThumb(slide.doc)}</div>
      ) : (
        <div className="grid h-full w-full grid-cols-[2fr_1fr] gap-8 p-8">
          <div className="flex flex-col justify-center gap-3">
            {slide && renderThumb(slide.doc)}
            <div className="text-right kol-helper-12 uppercase text-meta">{nn(index)} / {nn(last)}</div>
          </div>
          <div className="flex min-h-0 flex-col gap-6">
            <div className="opacity-64">{next && renderThumb(next.doc)}</div>
            <p className="min-h-0 flex-1 overflow-auto whitespace-pre-wrap kol-mono-12 text-body">{slide?.notes ?? ''}</p>
          </div>
        </div>
      )}
    </div>
  )
}
