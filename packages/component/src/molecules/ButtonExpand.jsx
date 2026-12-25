import { useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'

const TEXT = 'textarea, input:not([type="range"], [type="checkbox"], [type="radio"])'

/**
 * ButtonExpand — A button that opens sideways. A button that opens sideways to show what is in it.
 *
 * @param {string}                    icon                  the button's icon
 * @param {string}                    label                 the button's name
 * @param {ReactNode}                 children              what it opens to: an Input, a ControlSlider, a ButtonGroup
 * @param {string}                    [variant]             the look while closed, as a Button's; open looks the same in all
 * @param {'xs'|'sm'|'md'|'lg'}       [size='xs']           24, 28, 32 or 40 high
 * @param {boolean}                   [open]                open or closed, when you hold it yourself
 * @param {Function}                  [onOpenChange]        `(open) => void`
 * @param {boolean}                   [disabled=false]      cannot be opened
 * @param {string}                    [className]           extra classes
 */
export default function ButtonExpand({ icon, label, children, variant = 'primary', size = 'xs', open: held, onOpenChange, disabled = false, className = '' }) {
  const [own, setOwn] = useState(false)
  const open = (held ?? own) && !disabled
  const box = useRef(null), inside = useRef(null)
  const field = () => inside.current?.querySelector(TEXT)
  const set = (next) => { if (held == null) setOwn(next); onOpenChange?.(next) }
  useEffect(() => { if (held == null && field()?.value) setOwn(true) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!open) return undefined
    const away = (e) => { if (!box.current?.contains(e.target) && !field()?.value) set(false) }
    const esc = (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented || !box.current?.contains(document.activeElement) || field()?.value) return
      set(false)
      box.current.querySelector('button')?.focus()
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc) }
  }) // eslint-disable-line react-hooks/exhaustive-deps
  const press = () => {
    if (open && field()?.value) return field().focus()
    set(!open)
    if (!open) requestAnimationFrame(() => field()?.focus())
  }
  return (
    <div ref={box} data-state={open ? 'open' : 'closed'} className={`kol-btn-expand kol-btn-expand-${size} inline-flex shrink-0 items-center ${className}`.trim()}>
      <Button variant={open ? 'ghost' : variant} size={size} iconOnly={icon} aria-label={label} aria-expanded={open} disabled={disabled} onClick={press} />
      <div ref={inside} inert={!open} className="kol-btn-expand-inside grid min-w-0"><div className="flex min-w-0 items-center overflow-hidden">{children}</div></div>
    </div>
  )
}
