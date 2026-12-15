import { useEffect, useRef } from 'react'
import { pushLayer, popLayer, isTopLayer } from '../utilities/layerStack.js'
import CloseButton from './CloseButton.jsx'

/**
 * FullscreenOverlay — The scrim and sheet every overlay wears. the scrim + centred sheet every overlay in the repo
 * wears. Owns dismissal (Escape, backdrop, close button), scroll lock and
 * stacking; the consumer supplies the panel.
 *
 * The close control is the DS `Button` (icon-only, the `x` glyph) — the estate's
 * ONE close idiom, and therefore ONE SIZE: `sm` (24), matching `ShellDrawer`'s
 * (2026-09-03). It took Button's `md` default while the drawer's went to `sm`,
 * which is two sizes for one idiom — the thing the single-idiom ruling exists to
 * stop. It was a hand-rolled <button> printing a
 * literal `×` TEXT CHARACTER until 2026-08-01: no icon, no states, and a
 * typographic multiplication sign standing in for a glyph the icon set has
 * always shipped.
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
          <CloseButton className="kol-overlay-close" onClick={onClose} />
        )}
        {children}
      </div>
    </div>
  )
}
