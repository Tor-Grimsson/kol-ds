import Button from '../atoms/Button.jsx'
import Avatar from '../atoms/Avatar.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'

const ROW = 'w-full justify-start h-11 gap-3'
const HEAD = 'flex items-center px-3 kol-mono-16 text-oq-80'
const isSrc = (a) => /[/.:]/.test(a)
const WINDOW = ['meta', 'nav', 'onMinimise', 'onClose']

function SettingsHeader({ title, kind, actions, onClose, className = '' }) {
  return (
    <header className={`flex items-center gap-4 h-[60px] shrink-0 pl-6 pr-[15px] border-b border-ui-line ${className}`.trim()}>
      <h2 className="text-[14px] font-semibold leading-none">{title}</h2>
      {kind && <span className="text-[11px] text-oq-64 leading-none mt-px">{kind}</span>}
      <div className="ml-auto flex items-center gap-4">
        {actions}
        {onClose && <button type="button" aria-label="Close" onClick={onClose}
          className="ml-3 size-7 inline-flex items-center justify-center rounded-md text-[20px] leading-none text-oq-64 hover:text-(--kol-fg-96) hover:bg-(--kol-oq-08) kol-press">×</button>}
      </div>
    </header>
  )
}

/**
 * ModalHeader — The top row of a menu or window. The top row of a menu or a window: a picture or an icon and a title, or a window's name, its facts and the close.
 *
 * @param {'settings'}       [variant]     a settings window's header: 60 high over a rule, the title, its `kind`, the actions and the close
 * @param {ReactNode}        title         the title
 * @param {ReactNode}        [kind]        `settings`: the quiet second text beside the title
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
  if (props.variant === 'settings') return <SettingsHeader {...props} />
  const { title, avatar, icon, actions, onClick, meta, nav, onMinimise, onClose, className = '' } = props
  if (avatar == null && !onClick && WINDOW.some((k) => k in props)) {
    return (
      <div className={`kol-quicklook-header ${className}`.trim()}>
        {nav?.total > 1 && (
          <span className="flex shrink-0 items-center gap-1 mr-3">
            <Button variant="ghost" size="xs" iconOnly="chevron-left" onClick={nav.onPrev} aria-label="Previous" />
            <Button variant="ghost" size="xs" iconOnly="chevron-right" onClick={nav.onNext} aria-label="Next" />
            <span className="kol-quicklook-meta ml-3 whitespace-nowrap tabular-nums">{nav.index + 1} / {nav.total}</span>
          </span>
        )}
        {title && <span className="kol-quicklook-title truncate">{title}</span>}
        {meta && <span className="kol-quicklook-meta truncate">{meta}</span>}
        <span className="flex-1" />
        {actions}
        {onClose && <Button variant="ghost" iconOnly="x" aria-label="Close" onClick={onClose} />}
      </div>
    )
  }
  const cls = `${ROW} ${className}`.trim()
  const lead = avatar != null
    ? (typeof avatar === 'string' ? <Avatar {...(isSrc(avatar) ? { src: avatar } : { initial: avatar })} alt="" size="xs" /> : avatar)
    : icon && <IconLoader name={icon} size={22} />
  const body = <>{lead}{actions ? <span className="flex-1 text-left">{title}</span> : title}{actions && <span className="ml-auto flex shrink-0 items-center pointer-events-auto">{actions}</span>}</>
  if (onClick) return <Button variant="ghost" size="md" className={cls} onClick={onClick}>{body}</Button>
  return <div role="heading" aria-level={2} className={`${HEAD} ${cls} cursor-default pointer-events-none`}>{body}</div>
}
