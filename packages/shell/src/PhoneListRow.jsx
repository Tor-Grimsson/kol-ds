import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: organism, the rows of a mobile screen's full list and the name over a group of them */

const SANS = 'font-[family-name:var(--kol-font-family-sans)]'
const LINE_1 = 'text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh)'
const LINE_2 = 'text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh)'
const W2 = '[font-weight:var(--kol-phone-weight-strong)]'

/**
 * PhoneListRow: A row of a phone's full list. A row of a phone's full-screen list: an icon and a name, 56 high (chess.com's More).
 *
 * @param {string}    icon
 * @param {ReactNode} label
 * @param {ReactNode} [value]    at the right
 * @param {boolean}   [lit=false]
 * @param {'tile'}    [variant]  the row on a fill of its own, the lit one inside the accent line; stand them in a `PhoneStack`
 * @param {Function}  onClick
 */
export function PhoneListRow({ icon, label, value, lit = false, variant, onClick, ...rest }) {
  const tile = variant === 'tile'
  const look = tile ? `rounded-(--kol-phone-ctl-radius) border-2 bg-(--kol-ui-field) text-surface-on-primary ${lit ? 'border-accent-primary' : 'border-transparent'}` : lit ? 'text-accent-primary' : 'text-surface-on-primary'
  return (
    <button type="button" onClick={onClick} aria-current={lit || undefined} data-phone-list-row {...rest}
      className={`flex h-14 w-full items-center gap-4 px-(--kol-phone-margin) text-left outline-none active:opacity-70 ${LINE_1} ${W2} ${SANS} ${look}`}>
      {icon && <IconLoader name={icon} variant={lit ? 'solid' : 'outline'} size={24} />}
      <span className="min-w-0 truncate">{label}</span>
      {value != null && <span className="ml-auto shrink-0 tabular-nums">{value}</span>}
    </button>
  )
}

/**
 * PhoneCaption: The quiet name over a group of rows. The quiet name over a group of rows in a list.
 *
 * @param {ReactNode} children
 */
export function PhoneCaption({ children }) {
  return <div data-phone-caption className={`px-(--kol-phone-margin) pt-4 pb-1 ${LINE_2} ${W2} text-oq-64 ${SANS}`}>{children}</div>
}
