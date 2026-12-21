import Button from '../atoms/Button.jsx'
import { useEffect, useRef } from 'react'
import { pushLayer, popLayer, isTopLayer } from '../utilities/layerStack.js'

/**
 * FullscreenOverlay — A sheet over the whole page, closed by Escape, a press outside or its close button.
 *
 * @param {boolean}   open                 shown or not
 * @param {Function}  [onClose]            called to close it
 * @param {boolean}   [closeButton=true]   draws the close button
 * @param {boolean}   [scrim=false]        dims the page behind it
 * @param {Object}    [initialFocus]       a ref to what takes the focus first
 * @param {ReactNode} children             what it shows
 */
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function FullscreenOverlay({
  open, onClose, closeButton = true,
  initialFocus,
  scrim = false,
  children,
}) {
  const sheetRef = useRef(null)

  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  useEffect(() => {
    if (!open) return
    const layer = pushLayer()
    const onKey = (e) => {
      if (!isTopLayer(layer)) return
      if (e.key === 'Escape') { onCloseRef.current?.(); return }
      if (e.key !== 'Tab') return
      const sheet = sheetRef.current
      if (!sheet) return
      const nodes = sheet.querySelectorAll(FOCUSABLE)
      if (!nodes.length) { e.preventDefault(); sheet.focus(); return }
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const active = document.activeElement
      if (!sheet.contains(active)) { e.preventDefault(); first.focus() }
      else if (e.shiftKey && (active === first || active === sheet)) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const prevFocus = document.activeElement
    const prevRing = prevFocus?.matches?.(':focus-visible')
    const wanted = initialFocus?.current
    const target = wanted
      ? (typeof wanted.focus === 'function' && wanted.matches?.(FOCUSABLE)
          ? wanted
          : wanted.querySelector?.(FOCUSABLE) ?? wanted)
      : sheetRef.current
    target?.focus?.()
    return () => {
      popLayer(layer)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      if (prevRing && prevFocus instanceof HTMLElement) prevFocus.focus({ preventScroll: true })
    }
  }, [open, initialFocus])

  if (!open) return null

  const onBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose?.()
  }

  return (
    <div className={`kol-overlay${scrim ? ' kol-overlay-scrim' : ''}`} role="dialog" aria-modal="true" onMouseDown={onBackdropClick}>
      <div ref={sheetRef} tabIndex={-1} className="kol-overlay-sheet outline-none">
        {closeButton && (
          <Button variant="ghost" iconOnly="x" aria-label="Close" onClick={onClose} className="kol-overlay-close" />
        )}
        {children}
      </div>
    </div>
  )
}
