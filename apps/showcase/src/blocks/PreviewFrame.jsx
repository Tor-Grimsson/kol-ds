import { useEffect, useRef, useState } from 'react'

const REST = 500

/** Hands the page's light or dark to the preview, now and whenever it changes. */
function useThemeInto(frame) {
  useEffect(() => {
    const copy = () => {
      const root = frame.current?.contentDocument?.documentElement
      if (!root) return
      const theme = document.documentElement.dataset.theme
      if (theme) root.dataset.theme = theme
      else delete root.dataset.theme
    }
    copy()
    const el = frame.current
    el?.addEventListener('load', copy)
    const watch = new MutationObserver(copy)
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => { watch.disconnect(); el?.removeEventListener('load', copy) }
  }, [frame])
}

/** A page in a frame of its own. A scroll that starts on the site goes on over it: it takes the pointer once the pointer has
 *  rested on it for half a second, or on a press, and gives it back when the pointer leaves. */
export default function PreviewFrame({ title, src, still = false, onLoad, className = '', style }) {
  const box = useRef(null)
  const frame = useRef(null)
  const timer = useRef(0)
  const [live, setLive] = useState(false)
  useThemeInto(frame)
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (!live) return undefined
    const out = (e) => { if (!box.current?.contains(e.target)) setLive(false) }
    document.addEventListener('pointerdown', out)
    return () => document.removeEventListener('pointerdown', out)
  }, [live])
  const wait = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setLive(true), REST) }
  const leave = (e) => { clearTimeout(timer.current); if (e.pointerType === 'mouse') setLive(false) }
  const press = (e) => {
    clearTimeout(timer.current)
    setLive(true)
    const { left, top, width } = frame.current.getBoundingClientRect()
    const scale = width / frame.current.offsetWidth
    const at = frame.current.contentDocument?.elementFromPoint((e.clientX - left) / scale, (e.clientY - top) / scale)
    at?.dispatchEvent(new frame.current.contentWindow.MouseEvent('click', { bubbles: true, cancelable: true, view: frame.current.contentWindow }))
    frame.current.focus()
  }
  return (
    <div ref={box} data-live={live} className={`relative ${className}`.trim()} style={style} onPointerLeave={leave}>
      <iframe ref={frame} title={title} src={src} onLoad={onLoad} className={`block size-full border-0 bg-[var(--kol-surface-primary)] ${live && !still ? '' : 'pointer-events-none'}`} />
      {!live && <div aria-hidden="true" className="absolute inset-0" onClick={press} onPointerMove={(e) => e.pointerType === 'mouse' && wait()} onWheel={wait} />}
    </div>
  )
}
