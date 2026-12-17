import Button from '../atoms/Button.jsx'
import Avatar from '../atoms/Avatar.jsx'
import CloseButton from './CloseButton.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'

const ROW = 'w-full justify-start h-11 gap-3'
const NAV_LG = 'kol-btn kol-btn-nav kol-btn-md kol-mono-16'
const isSrc = (a) => /[/.:]/.test(a)
const WINDOW = ['meta', 'nav', 'onMinimise', 'onClose']

/**
 * ModalHeader — The top row of a menu or a window: a picture or an icon and a title, or a window's name, its facts and the close.
 *
 * @param {ReactNode}        title         the title
 * @param {string|ReactNode} [avatar]      a picture's address, initials, or a node
 * @param {string}           [icon]        one of your icons, when there is no avatar
 * @param {ReactNode}        [actions]     controls at the right
 * @param {Function}         [onClick]     makes the whole row a button
 * @param {ReactNode}        [meta]        a window: the facts after the name
 * @param {Object}           [nav]         a window: `{ index, total, onPrev, onNext }`
 * @param {Function}         [onMinimise]  a window: draws the window row
 * @param {Function}         [onClose]     a window: shows the close button
 * @param {string}           [className]   extra classes
 */
export default function ModalHeader(props) {
  const { title, avatar, icon, actions, onClick, meta, nav, onMinimise, onClose, className = '' } = props
  if (avatar == null && !onClick && WINDOW.some((k) => k in props)) {
    return (
      <div className={`kol-quicklook-header ${className}`.trim()}>
        {nav?.total > 1 && (
          <span className="flex shrink-0 items-center gap-1 mr-3">
            <Button variant="nav" size="xs" iconOnly="chevron-left" onClick={nav.onPrev} aria-label="Previous" />
            <Button variant="nav" size="xs" iconOnly="chevron-right" onClick={nav.onNext} aria-label="Next" />
            <span className="kol-quicklook-meta ml-3 whitespace-nowrap tabular-nums">{nav.index + 1} / {nav.total}</span>
          </span>
        )}
        {title && <span className="kol-quicklook-title truncate">{title}</span>}
        {meta && <span className="kol-quicklook-meta truncate">{meta}</span>}
        <span className="flex-1" />
        {actions}
        {onClose && <CloseButton size="xs" onClick={onClose} />}
      </div>
    )
  }
  const cls = `${ROW} ${className}`.trim()
  const lead = avatar != null
    ? (typeof avatar === 'string' ? <Avatar {...(isSrc(avatar) ? { src: avatar } : { initial: avatar })} alt="" size="xs" /> : avatar)
    : icon && <IconLoader name={icon} size={22} />
  const body = <>{lead}{actions ? <span className="flex-1 text-left">{title}</span> : title}{actions && <span className="ml-auto flex shrink-0 items-center pointer-events-auto">{actions}</span>}</>
  if (onClick) return <Button variant="nav" size="md" className={cls} onClick={onClick}>{body}</Button>
  return <div role="heading" aria-level={2} className={`${NAV_LG} ${cls} cursor-default pointer-events-none`}>{body}</div>
}
