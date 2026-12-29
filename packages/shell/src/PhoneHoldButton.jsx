import { useRef, useState } from 'react'
import { Menu } from '@kolkrabbi/kol-component'
import Icon from '@kolkrabbi/kol-component/utilities/kolboxGlyph'

/**
 * PhoneHoldButton: One button for related actions. One button for a list of related actions: a tap runs the first, a hold opens them all. A fill grows
 * behind the word across the hold; a finger slid off the button runs nothing. Enter and Space run the first, the down
 * arrow opens the list.
 *
 * @param {string}   label        the word, and the menu's name
 * @param {string}   [icon]       an icon before the word
 * @param {Array}    rows         `[{ label, run }]`; `rows[0]` is the tap
 * @param {number}   [hold=450]   milliseconds until the list opens
 */
export default function PhoneHoldButton({ label, icon, rows = [], hold = 450 }) {
  const at = useRef(null)
  const fill = useRef(null)
  const press = useRef(null)
  const [open, setOpen] = useState(false)
  const stop = () => {
    if (!press.current) return false
    clearTimeout(press.current.timer)
    press.current.run?.cancel()
    press.current = null
    return true
  }
  const over = (e) => {
    const r = at.current.getBoundingClientRect()
    return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
  }
  const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <>
      <button ref={at} type="button" aria-label={label} aria-haspopup="menu" aria-expanded={open} data-phone-hold data-phone-filled
        onPointerDown={() => {
          stop()
          press.current = {
            timer: setTimeout(() => { stop(); setOpen(true) }, hold),
            run: still ? null : fill.current?.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: hold, easing: 'linear' }),
          }
        }}
        onPointerMove={(e) => { if (press.current && !over(e)) stop() }}
        onPointerUp={(e) => { if (stop() && over(e)) rows[0]?.run?.() }}
        onPointerCancel={stop}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rows[0]?.run?.() }
          if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true) }
        }}
        onContextMenu={(e) => e.preventDefault()}
        className="kol-btn kol-btn-accent kol-btn-xs shrink-0 select-none">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"><span ref={fill} className="absolute inset-0 origin-left scale-x-0 bg-(--kol-fg-24)" /></span>
        <span className="flex items-center gap-2">{icon && <Icon name={icon} size={16} />}{label}</span>
      </button>
      <Menu aria-label={label} anchor={at} open={open} onClose={() => setOpen(false)} onSelect={(row) => row.run?.()} size="lg"
        groups={[rows]} />
    </>
  )
}
