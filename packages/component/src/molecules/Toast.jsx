import { useEffect, useState } from 'react'
import Button from '../atoms/Button.jsx'

/**
 * Toast — A short message that floats up. A short message that floats up for a moment, with one action.
 *
 *   toast({ message: 'Saved', action: 'Show in Files', onAction })
 *   <ToastHost />
 *
 * @param {ReactNode} [message]   what happened
 * @param {string}    [action]    the words of a text Button after it
 * @param {Function}  [onAction]  called by the button
 */
export default function Toast({ message, action, onAction }) {
  return (
    <div role="status" data-toast
      className="kol-toast kol-overlay-surface flex items-center gap-3 overflow-clip py-2 pr-3 pl-4">
      <span className="kol-toast-message shrink-0 whitespace-nowrap">{message}</span>
      {action && <Button variant="text" onClick={onAction} className="h-auto! border-0! p-0!">{action}</Button>}
    </div>
  )
}

const TOAST_EVENT = 'kol:toast'

/** toast — raise one Toast in the ToastHost: `toast({ message, action, onAction })`. */
export const toast = (detail) => window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail }))

/** ToastHost — Where a Toast shows. At the foot of the window, centred, for 4 seconds or until the next one. Mount it once. */
export function ToastHost() {
  const [t, setT] = useState(null)
  useEffect(() => {
    let timer
    const on = (e) => { clearTimeout(timer); setT({ ...e.detail, key: Date.now() }); timer = setTimeout(() => setT(null), 4000) }
    window.addEventListener(TOAST_EVENT, on)
    return () => { window.removeEventListener(TOAST_EVENT, on); clearTimeout(timer) }
  }, [])
  if (!t) return null
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center">
      <div key={t.key} className="pointer-events-auto transition-[opacity,translate] duration-300 ease-(--kol-ease-house) starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none">
        <Toast key={t.key} message={t.message} action={t.action} onAction={() => { t.onAction?.(); setT(null) }} />
      </div>
    </div>
  )
}
