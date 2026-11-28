import { useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ModalHeader from './ModalHeader.jsx'
import ModalShell from './ModalShell.jsx'

/* taxonomy-ok: molecule — ModalHeader (molecule) on ModalShell (molecule) + kol-icons's IconLoader. */

/**
 * QuickLookFrame — The preview window. the Finder Quick Look window (user 2026-09-23: *"put them in a container LIKE
 * FINDER … it just makes everything in the design easier to manage if its wrapped together"*).
 * Every kind sat loose on the scrim with its own chrome — a caption line under a picture, a bar
 * floating over a video, a see-through page — so no two kinds looked like one feature. One
 * opaque window now holds all of them:
 *
 *   header  ‹ › n / N · the file's name · its facts · the kind's actions and the close, right-aligned
 *   body    the media at its own aspect ratio, capped to the viewport — the window hugs it
 *   footer  the transport, when the kind has one (`PlaybackBar docked`)
 *
 * RESIZABLE (user 2026-09-23, Finder's corner): drag the bottom-right corner and the window takes
 * that size; the body's caps follow it, so media still fits and documents get the room. `size` /
 * `onResize` let a caller keep the size across files (Finder keeps it); without them the window
 * holds its own.
 *
 * @param {string}    title    the file's name
 * @param {ReactNode} meta     facts after the name (size · dimensions · length)
 * @param {ReactNode} actions  the kind's controls, right-aligned in the header
 * @param {Function}  onClose  shows the close control when given
 * @param {Object}    nav      `{ index, total, onPrev, onNext }` — ‹ › and `1 / 2` beside the close,
 *                             Finder's, when the window pages through more than one file
 * @param {Object}    size     `{ w, h }` in px, or null for the automatic size
 * @param {Function}  onResize ({ w, h }) => void while the corner is dragged
 * @param {ReactNode} footer   the transport row
 * @param {ReactNode} children the body
 */
export default function QuickLookFrame({ title, meta, actions, onClose, nav, size: sizeProp, onResize, footer, className = '', children }) {
  const [own, setOwn] = useState(null)
  const size = sizeProp !== undefined ? sizeProp : own
  const setSize = onResize ?? setOwn
  const ref = useRef(null)
  const drag = useRef(null)
  const header = title || meta || actions || onClose || nav

  const onPointerDown = (e) => {
    e.preventDefault()
    const box = ref.current.getBoundingClientRect()
    drag.current = { x: e.clientX, y: e.clientY, w: box.width, h: box.height }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    /* the window is centred, so a corner drag grows it on both sides — twice the pointer's travel */
    const w = Math.max(360, Math.min(window.innerWidth - 32, d.w + (e.clientX - d.x) * 2))
    const h = Math.max(240, Math.min(window.innerHeight - 32, d.h + (e.clientY - d.y) * 2))
    setSize({ w: Math.round(w), h: Math.round(h) })
  }
  const onPointerUp = () => { drag.current = null }

  const grip = { role: 'separator', 'aria-label': 'Resize', onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp }
  /* THE PANEL IS ModalShell's (W2.2, 2026-11-08): the lift surface and the one modal radius; the oq-12 hairline the
   * window wore went with its own panel style — the scrim is the edge, as on every other KOL overlay */
  const style = size ? { width: size.w, height: size.h, '--kol-ql-frame-h': `${size.h}px`, '--kol-ql-max-w': `${size.w}px` } : undefined
  return (
    <ModalShell ref={ref} style={style}
      className={`kol-quicklook${footer ? ' kol-quicklook--footer' : ''}${size ? ' kol-quicklook--sized' : ''} ${className}`.trim()}
      header={header && <ModalHeader title={title} meta={meta} actions={actions} nav={nav} onClose={onClose} />}
      footer={<>{footer && <div className="kol-quicklook-footer">{footer}</div>}<span className="kol-quicklook-grip" {...grip} /></>}>
      <div className="kol-quicklook-body">{children}</div>
    </ModalShell>
  )
}
