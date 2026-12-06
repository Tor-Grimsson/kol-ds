import Button from '../atoms/Button.jsx'
import Avatar from '../atoms/Avatar.jsx'
import CloseButton from './CloseButton.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: molecule — Avatar (atom) or kol-icons's IconLoader, a title and trailing actions on Button's nav row; the window row nests Button (atom) + CloseButton (molecule) */

/* class-for-class MenuFloatRows' avatar row (menu-system W4.1, 2026-11-07): the nav Button's lg row */
const ROW = 'w-full justify-start h-11 gap-3'
/* the classes Button emits for `variant="nav" size="lg"` — the static header draws the same row without the press */
const NAV_LG = 'kol-btn kol-btn-nav kol-btn-lg kol-mono-16'
const isSrc = (a) => /[/.:]/.test(a)
/* a window's controls — passing any of them (even undefined, as QuickLookFrame does) draws the window row */
const WINDOW = ['meta', 'nav', 'onMinimise', 'onClose']

/**
 * ModalHeader — The top row of every modal. The top row of every sheet and modal: two rows.
 * User 2026-11-07: *"why not just modalheader?"*; 2026-11-08 — the
 * window row that was QuickLookHeader folded in, class for class (QuickLookHeader is its deprecated alias).
 *
 * THE MENU ROW (MenuFloatRows' account row, PanelsMenu's title) — an avatar or a glyph, the title, trailing `actions`. With
 * `onClick` the row is the pressable nav Button; without, the same row as a heading that takes no press. Drawn when
 * `avatar` or `onClick` is set, or when no window control is passed.
 *
 * THE WINDOW ROW (QuickLookFrame) — drawn when `meta`, `nav`, `onMinimise` or
 * `onClose` is passed: ‹ › n / N · the file's name · its facts · the actions · the close, on `.kol-quicklook-header`.
 *
 * @param {ReactNode} title
 * @param {string|ReactNode} [avatar]  menu row: a picture url, initials, or a node drawn as is
 * @param {string}    [icon]       a kol-icons name — the menu row's lead when there is no avatar
 * @param {ReactNode} [actions]    trailing controls (before the close on the window row)
 * @param {Function}  [onClick]    menu row: makes the row a press (the account row)
 * @param {ReactNode} [meta]       window, default look: the facts after the name
 * @param {Object}    [nav]        window, default look: `{ index, total, onPrev, onNext }`
 * @param {Function}  [onMinimise] window: shows the − control
 * @param {Function}  [onClose]    window: shows the × control
 * @param {string}    [className]
 */
export default function ModalHeader(props) {
  const { title, avatar, icon, actions, onClick, meta, nav, onMinimise, onClose, className = '' } = props
  if (avatar == null && !onClick && WINDOW.some((k) => k in props)) {
    return (
      <div className={`kol-quicklook-header ${className}`.trim()}>
        {nav?.total > 1 && (
          /* the pager is its own group: the count sits off the chevrons, and the group sits clear of
           * the file's name (user 2026-09-23) */
          <span className="flex items-center gap-1 mr-3">
            <Button variant="nav" size="sm" iconOnly="chevron-left" onClick={nav.onPrev} aria-label="Previous" />
            <Button variant="nav" size="sm" iconOnly="chevron-right" onClick={nav.onNext} aria-label="Next" />
            <span className="kol-mono-12 text-meta tabular-nums ml-3">{nav.index + 1} / {nav.total}</span>
          </span>
        )}
        {title && <span className="kol-mono-12 text-strong truncate">{title}</span>}
        {meta && <span className="kol-mono-12 text-meta truncate">{meta}</span>}
        <span className="flex-1" />
        {actions}
        {/* THE ESTATE'S CLOSE IDIOM, and every header control wears it (user 2026-09-23): bare at
          * rest, a wash on hover — a filled container read as a second surface on the header. LAST, at the
          * far right (user 2026-10-18: *"X should be space between justify on the right"*) */}
        {onClose && <CloseButton size="sm" onClick={onClose} />}
      </div>
    )
  }
  const cls = `${ROW} ${className}`.trim()
  const lead = avatar != null
    ? (typeof avatar === 'string' ? <Avatar {...(isSrc(avatar) ? { src: avatar } : { initial: avatar })} alt="" size="xs" /> : avatar)
    : icon && <IconLoader name={icon} size={22} />
  const body = <>{lead}{actions ? <span className="flex-1 text-left">{title}</span> : title}{actions && <span className="ml-auto flex shrink-0 items-center pointer-events-auto">{actions}</span>}</>
  if (onClick) return <Button variant="nav" size="lg" className={cls} onClick={onClick}>{body}</Button>
  return <div role="heading" aria-level={2} className={`${NAV_LG} ${cls} cursor-default pointer-events-none`}>{body}</div>
}
