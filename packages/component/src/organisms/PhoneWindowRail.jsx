import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Button from '../atoms/Button.jsx'
import { Menu } from '../molecules/Menu.jsx'
import PhoneRail from './PhoneRail.jsx'

const SANS = 'font-[family-name:var(--kol-font-family-sans)]'
const W2 = '[font-weight:var(--kol-phone-weight-strong)]'

/**
 * PhoneTitleBar: The bar at a phone screen's head. The bar at the head of a phone's screen or window: back or close at the left, the name centred, and
 * what ends it at the right. 44 high under the status band (chess.com and ESPN both: top 47, height 44).
 *
 * @param {ReactNode} title
 * @param {'back'|'close'} [start]     the icon at the left; unset, none
 * @param {Function}  [onStart]
 * @param {string}    [startLabel]     its accessible name (Back, Close)
 * @param {ReactNode} [end]            at the right (a press, a word)
 * @param {Array}     [more]           groups of `{ label, icon?, run, disabled?, danger? }`: a More press at the right opens them as a menu
 * @param {string}    [moreLabel='More']
 * @param {boolean}   [safe=true]      stand under the status band; off inside a rail
 */
export function PhoneTitleBar({ title, start, onStart, startLabel, end = null, more, moreLabel = 'More', safe = true, className = '' }) {
  const at = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <header data-density="phone" className={`shrink-0 ${safe ? 'pt-(--kol-safe-top)' : ''} text-surface-on-primary ${SANS} ${className}`.trim()}>
      <div className="relative flex h-11 items-center justify-between px-1" data-phone-title>
        <span className="flex w-11 shrink-0 justify-center">
          {start && (
            <Button variant="ghost" iconOnly={start === 'close' ? 'close' : 'arrow-left'} aria-label={startLabel ?? (start === 'close' ? 'Close' : 'Back')} onClick={onStart} />
          )}
        </span>
        <span className={`pointer-events-none absolute inset-x-14 truncate text-center text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) ${W2}`}>{title}</span>
        <span className="flex min-w-11 shrink-0 items-center justify-end">
          {end}
          {more && <span ref={at} className="flex w-11 justify-center"><Button variant="ghost" iconOnly="more" aria-label={moreLabel} aria-expanded={open} onClick={() => setOpen((o) => !o)} /></span>}
        </span>
      </div>
      {more && <Menu aria-label={moreLabel} anchor={at} open={open} onClose={() => setOpen(false)} onSelect={(row) => row.run?.()} size="lg" groups={more} />}
    </header>
  )
}

/**
 * PhoneWindow: A page inside a phone's window. A window's page: the title bar with its close cross at the left, kept in place, then the page on the
 * phone's margin (chess.com's Choose Time, ESPN's Achievements).
 *
 * @param {ReactNode} title
 * @param {Function}  onClose
 * @param {ReactNode} [end]     at the bar's right
 * @param {boolean}   [flush]   the page runs edge to edge (a list of rows that carry their own margin)
 * @param {ReactNode} children
 */
export function PhoneWindow({ title, onClose, end = null, flush = false, children }) {
  return (
    <div data-density="phone" data-phone-window className={`flex flex-col ${SANS}`}>
      <div className="sticky top-0 z-1 touch-none bg-surface-secondary" data-catalog-head><PhoneTitleBar safe={false} title={title} start="close" onStart={onClose} end={end} /></div>
      <div className={`flex flex-col pt-2 pb-4 ${flush ? '' : 'gap-4 px-(--kol-phone-margin)'}`}>{children}</div>
    </div>
  )
}

/**
 * PhoneWindowRail: A window that rises from the foot. A window over a phone's screen: it comes up from the foot to just under the status band, and a swipe
 * down or its cross closes it.  Draw it only while it is open.
 *
 * @param {ReactNode} title
 * @param {Function}  onClose
 * @param {ReactNode} [end]          PhoneWindow's
 * @param {boolean}   [flush]        PhoneWindow's
 * @param {boolean}   [fit=false]    as tall as what is in it (a short form)
 * @param {boolean}   [modal=false]  over the whole page with a scrim behind it, for a window that no mobile frame draws
 * @param {ReactNode} children
 */
export default function PhoneWindowRail({ title, onClose, end, flush, fit = false, modal = false, children }) {
  const rail = (
    <PhoneRail label={typeof title === 'string' ? title : 'Window'} rest="full" top="safe" fit={fit} modal={modal} bottomClear={0} onRest={(r) => r === 'min' && onClose?.()} onCloseCatalog={onClose}
      catalog={<PhoneWindow title={title} onClose={onClose} end={end} flush={flush}>{children}</PhoneWindow>} />
  )
  return modal ? createPortal(rail, document.body) : rail
}
