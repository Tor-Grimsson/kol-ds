import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from '../atoms/ButtonBase.jsx'

const SIZE = { md: 'gap-4 px-4 py-3', sm: 'gap-3 px-3 py-2' }
const BODY = { md: 'px-4 pb-3', sm: 'px-3 pb-2' }
const PRESS = {
  filled: '[--kol-press-hover-bg:var(--kol-ui-field-hover)] [--kol-press-active-bg:var(--kol-ui-field-deep)]',
  plain: '[--kol-press-hover-bg:var(--kol-ui-field)] [--kol-press-active-bg:var(--kol-ui-field-hover)]',
}

/**
 * Item — A row with a picture or an icon, a title, a description and actions.
 *
 * @param {ReactNode}   title                the name
 * @param {ReactNode}   [description]        a line or two under the name
 * @param {string}      [icon]               an icon before the words, by your icons' name
 * @param {ReactNode}   [media]              a picture or an Avatar before the words, in place of `icon`
 * @param {ReactNode}   [actions]            buttons at the right
 * @param {ReactNode}   [children]           what the row opens: pressing the row shows it under the row, and hides it again
 * @param {boolean}     [defaultOpen=false]  the row starts open
 * @param {boolean}     [filled=false]       the row on a fill
 * @param {'md'|'sm'}   [size='md']          the space around the words
 * @param {string}      [href]               the row is a link
 * @param {Function}    [onClick]            the row is pressed
 * @param {ElementType} [linkComponent]      a router's Link, given `to` in place of `href`
 * @param {string}      [className]          extra classes
 */
export default function Item({ title, description, icon, media, actions, children, defaultOpen = false, filled = false, size = 'md', href, onClick, linkComponent, className = '', ...props }) {
  const [open, setOpen] = useState(defaultOpen)
  const opens = children != null
  const press = opens ? (e) => { setOpen((o) => !o); onClick?.(e) } : onClick
  const live = href != null || press != null
  const shape = `flex w-full min-w-0 items-center text-left no-underline transition-colors duration-150 motion-reduce:transition-none ${SIZE[size] ?? SIZE.md}`
  const fill = filled && !opens ? 'bg-ui-field' : ''
  const round = opens ? '' : 'rounded-[var(--kol-radius-8)]'
  const words = (
    <>
      {media ?? (icon && <IconLoader name={icon} size={20} className="shrink-0 text-(--kol-ui-icon)" />)}
      <span className="kol-field-words flex-1">
        <span className="kol-field-label truncate">{title}</span>
        {description != null && <span className="kol-field-description line-clamp-2">{description}</span>}
      </span>
      {actions != null && <span className="flex shrink-0 items-center gap-2">{actions}</span>}
      {opens && <IconLoader name="chevron-down" size={16} className={`shrink-0 text-(--kol-ui-icon) transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />}
    </>
  )
  const keys = (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); press(e) } }
  const row = !live
    ? <div {...props} className={`${shape} ${round} ${fill} ${className}`.replace(/\s+/g, ' ').trim()}>{words}</div>
    : (
      <ButtonBase {...(opens ? {} : props)} {...(href != null ? { href, linkComponent } : { as: 'div', role: 'button', tabIndex: 0, onKeyDown: keys, 'aria-expanded': opens ? open : undefined })}
        onClick={press} className={`${shape} ${round} ${fill} ${PRESS[filled ? 'filled' : 'plain']} [--kol-press-hover-fg:currentColor] ${opens ? '' : className}`.replace(/\s+/g, ' ').trim()}>
        {words}
      </ButtonBase>
    )
  if (!opens) return row
  return (
    <div {...props} className={`flex w-full min-w-0 flex-col overflow-hidden rounded-[var(--kol-radius-8)] ${filled ? 'bg-ui-field' : ''} ${className}`.replace(/\s+/g, ' ').trim()}>
      {row}
      <div className={`grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden" inert={!open || undefined}>
          <div className={`kol-field-description ${BODY[size] ?? BODY.md}`}>{children}</div>
        </div>
      </div>
    </div>
  )
}
