import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import Button from '../atoms/Button.jsx'
import ModalShell from '../molecules/ModalShell.jsx'
import { openLayer, pushLayer, popLayer, isTopLayer } from '../utilities/layerStack.js'

/**
 * AlertDialog — A window that asks and waits. A window that asks before something happens and waits for the answer.
 *
 * @param {boolean}   open               shown or not
 * @param {ReactNode} title              the question
 * @param {ReactNode} [description]      a line that says what will happen
 * @param {string}    [cancel='Cancel']  the words on the button that backs out
 * @param {string}    [action='OK']      the words on the button that goes ahead
 * @param {Function}  [onCancel]         called on the cancel button, on Escape and on a press outside
 * @param {Function}  [onAction]         called on the action button
 * @param {boolean}   [danger=false]     the action in the danger tone, for something that cannot be undone
 * @param {ReactNode} [children]         more under the description
 */
export default function AlertDialog({ open, title, description, cancel = 'Cancel', action = 'OK', onCancel, onAction, danger = false, children }) {
  const ref = useRef(null)
  const cancelRef = useRef(onCancel)
  cancelRef.current = onCancel

  useEffect(() => {
    if (!open) return undefined
    const layer = pushLayer()
    const off = openLayer(ref.current)
    const back = document.activeElement
    ref.current?.querySelector('[data-alert-cancel]')?.focus({ preventScroll: true })
    const onKey = (e) => {
      if (!isTopLayer(layer)) return
      if (e.key === 'Escape') { e.preventDefault(); cancelRef.current?.(); return }
      if (e.key !== 'Tab') return
      const els = [...ref.current.querySelectorAll('button, input, select, textarea, a[href]')].filter((el) => !el.disabled)
      if (!els.length) return
      const i = els.indexOf(document.activeElement)
      e.preventDefault()
      els[e.shiftKey ? (i <= 0 ? els.length - 1 : i - 1) : (i === els.length - 1 ? 0 : i + 1)].focus()
    }
    document.addEventListener('keydown', onKey)
    return () => { popLayer(layer); off(); document.removeEventListener('keydown', onKey); back?.focus?.({ preventScroll: true }) }
  }, [open])

  if (!open || typeof document === 'undefined') return null
  return createPortal(
    <div ref={ref} onPointerDown={(e) => { if (e.target === e.currentTarget) cancelRef.current?.() }} className="kol-popover-layer-dim kol-popover-layer-center fixed inset-0 flex items-center justify-center transition-opacity duration-200 ease-(--kol-ease-house) starting:opacity-0 motion-reduce:transition-none">
      <ModalShell
        role="alertdialog"
        aria-modal="true"
        title={title}
        width="var(--kol-modal-prompt-w)"
        className="max-w-[90vw] min-w-80 transition-[scale] duration-200 ease-(--kol-ease-house) starting:scale-95 motion-reduce:transition-none"
        footer={(
          <>
            <Button variant="primary" size="xs" onClick={onCancel} data-alert-cancel>{cancel}</Button>
            <Button variant={danger ? 'danger' : 'inverse'} size="xs" onClick={onAction}>{action}</Button>
          </>
        )}
      >
        {description && <p className="kol-panel-shell-body px-4 pb-4">{description}</p>}
        {children && <div className="px-4 pb-4">{children}</div>}
      </ModalShell>
    </div>,
    document.body,
  )
}
