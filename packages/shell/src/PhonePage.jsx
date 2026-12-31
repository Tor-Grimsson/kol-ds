import { Button, MobileLargeTitle } from '@kolkrabbi/kol-component'
import MobileTopBlur from './MobileTopBlur.jsx'

const mark = (e) => e.currentTarget.toggleAttribute('data-moved', e.currentTarget.scrollTop > 0)

/* taxonomy-ok: organism, a phone's list screen and the rows and pages that stand on it */

const SANS = 'font-[family-name:var(--kol-font-family-sans)]'
const LINE_1 = 'text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh)'
const LINE_2 = 'text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh)'

/**
 * PhonePage: A phone's list screen. A phone's list screen: the large title at the left, what stands beside it at the right, then the page in
 * one column that scrolls under the places bar. Everything sits on the phone's one margin and starts under the status
 * band. Once it is moved, what scrolls up blurs and fades into the page's colour there (`MobileTopBlur`). kol-fxr's Recents is this shape (plan-2026-12-26-chess-phone-second-pass 1.3, 1.4, 5.1).
 *
 * @param {ReactNode} title          the large title
 * @param {ReactNode} [head]         the page's own head, in place of the title and `end`
 * @param {ReactNode} [end]          at the title's right (an avatar, a round button)
 * @param {boolean}   [bleed=false]  the body runs edge to edge; the caller keeps the margin
 * @param {boolean}   [wide=false]   on a tablet held upright the page keeps the 16 margin; off, its column is at most 680
 * @param {boolean}   [bar=true]     leave room for the places bar at the foot
 * @param {ReactNode} [action]       the page's one press, fixed above the places bar (chess.com's Play)
 * @param {ReactNode} children       the page
 * @param {string}    [className]
 */
export default function PhonePage({ title, head, end = null, bleed = false, wide = false, bar = true, action = null, children, className = '', onScroll, ...rest }) {
  return (
    <div data-density="phone" data-phone-page={wide ? 'wide' : ''} {...rest} onScroll={(e) => { mark(e); onScroll?.(e) }}
      className={`h-full overflow-x-hidden overflow-y-auto overscroll-contain pt-(--kol-safe-top) text-surface-on-primary ${SANS} ${bar ? (action ? 'pb-[calc(176px+var(--kol-safe-bottom))]' : 'pb-[calc(104px+var(--kol-safe-bottom))]') : 'pb-[max(16px,var(--kol-safe-bottom))]'} ${className}`.trim()}>
      <MobileTopBlur flow />
      {head ?? <div className="flex min-h-(--kol-phone-top) items-start justify-between gap-3 px-(--kol-phone-margin) pt-4 pb-3" data-phone-page-head>
        <MobileLargeTitle className="min-w-0">{title}</MobileLargeTitle>
        {end && <span className="flex h-[41px] shrink-0 items-center gap-2 [&>.kol-btn-icon.kol-tone-ghost:last-child]:-mr-2">{end}</span>}
      </div>}
      <div className={bleed ? '' : 'px-(--kol-phone-margin)'} data-phone-page-body>{children}</div>
      {action && <div className="fixed inset-x-(--kol-phone-margin) bottom-[91px] z-20" data-phone-page-action>{action}</div>}
    </div>
  )
}

/**
 * PhoneRow: One row of a phone's list. One row of a phone's list: a picture or icon, a name over a quieter second line, and what ends the row.
 * As tall as the phone's row, taller with a picture. The whole row is the press.
 *
 * @param {ReactNode} title        the name
 * @param {ReactNode} [sub]        the second line
 * @param {ReactNode} [lead]       before the words (a picture, an avatar, an icon)
 * @param {ReactNode} [end]        after them (a value, a chevron)
 * @param {boolean}   [lit=false]  the picked row
 * @param {Function}  [onClick]
 * @param {string}    [className]
 */
export function PhoneRow({ title, sub, lead = null, end = null, lit = false, onClick, className = '', ...rest }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag {...(onClick ? { type: 'button', onClick } : {})} data-phone-row aria-current={lit || undefined} {...rest}
      className={`flex min-h-(--kol-phone-row) w-full shrink-0 items-center gap-3 py-1 text-left outline-none select-none ${SANS} ${onClick ? 'active:opacity-70' : ''} ${className}`.trim()}>
      {lead && <span className="flex shrink-0 items-center">{lead}</span>}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={`truncate ${LINE_1} ${lit ? '[font-weight:var(--kol-phone-weight-strong)] text-accent-primary' : '[font-weight:var(--kol-phone-weight)] text-surface-on-primary'}`} data-name>{title}</span>
        {sub && <span className={`truncate ${LINE_2} [font-weight:var(--kol-phone-weight)] text-oq-64`}>{sub}</span>}
      </span>
      {end && <span className={`flex shrink-0 items-center gap-2 ${LINE_2} [font-weight:var(--kol-phone-weight)] text-oq-64`}>{end}</span>}
    </Tag>
  )
}

/**
 * PhoneRailPage: One page in a phone's rail. One page standing in a PhoneRail's `catalog`: its name and Done in a head that stays, then the page
 * on the phone's margin. For what a desk app shows in a floating box: a form, a list to pick from.
 *
 * @param {ReactNode} title
 * @param {Function}  [onClose]            set, Done is drawn
 * @param {string}    [closeLabel='Done']
 * @param {ReactNode} children
 */
export function PhoneRailPage({ title, onClose, closeLabel = 'Done', children }) {
  return (
    <div data-density="phone" className={`flex flex-col px-(--kol-phone-margin) ${SANS}`} data-phone-rail-page>
      <div className="sticky top-0 z-1 flex h-(--kol-ctl) shrink-0 touch-none items-center justify-between bg-surface-secondary" data-catalog-head>
        <span className="text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) [font-weight:var(--kol-phone-weight-strong)] text-surface-on-primary">{title}</span>
        {onClose && <Button variant="ghost" onClick={onClose}>{closeLabel}</Button>}
      </div>
      <div className="flex flex-col gap-3 pt-2 pb-4">{children}</div>
    </div>
  )
}

/**
 * PhoneDeskOnly: A phone's card for a desk screen. What a phone shows in place of a screen it does not carry: the screen's name, a line on why, and the
 * ways on. kol-fxr's GatePhone is the reference.
 *
 * @param {ReactNode} title    the screen's name
 * @param {ReactNode} note     why it is not here
 * @param {Array}     actions  `[{ label, onPress }]`, the ways on; the first is filled
 */
export function PhoneDeskOnly({ title, note, actions = [] }) {
  return (
    <PhonePage title={title} data-phone-desk-only>
      <p className={`m-0 ${LINE_1} [font-weight:var(--kol-phone-weight)] text-oq-64`}>{note}</p>
      <div className="mt-6 flex flex-col gap-2">
        {actions.map((a, i) => <Button key={a.label} variant={i === 0 ? 'accent' : 'primary'} className="w-full" onClick={a.onPress}>{a.label}</Button>)}
      </div>
    </PhonePage>
  )
}
