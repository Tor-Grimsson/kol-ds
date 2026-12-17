import { useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { InTooltip, PopoverPanel, Tooltip, usePopover } from '../utilities/Popover.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { Menu } from './Menu.jsx'

const TONE_LOOK = { primary: 'secondary', inverted: 'primary', outline: 'outline', ghost: 'ghost', danger: 'destructive', accent: 'accent' }

/**
 * ButtonSplit — A main action with a menu of the others beside it.
 *
 * @param {ReactNode}                 children                    the main action's label
 * @param {string}                    [icon]                      an icon before the label
 * @param {Function}                  onClick                     the main action
 * @param {Array}                     [items]                     the menu's rows, `{ label, onPress, disabled }` for each
 * @param {Function}                  [menu]                      `(close) => ReactNode`, your own menu in place of `items`
 * @param {Array}                     [groups]                    a Menu's groups, in place of `items`
 * @param {Function}                  [onSelect]                  `(row) => void`, a row picked from `groups`
 * @param {Function}                  [onMenu]                    the arrow's press, when you open the menu yourself
 * @param {boolean}                   [menuOpen]                  your menu is open; the arrow shows it
 * @param {Function}                  [onRename]                  `(name) => void`; the main half becomes a field to rename in
 * @param {string}                    [renameValue]               the name the field starts with
 * @param {'tool'|'action'|'joined'}  [variant]                   `joined` the two halves as one pair of Buttons; `tool` and `action` the hover of an icon split
 * @param {string}                    [tone]                      the Buttons' tone
 * @param {'xs'|'sm'|'md'|'lg'}       [size='xs']                 24, 28, 32 or 40 high
 * @param {boolean}                   [disabled=false]            the main action cannot be pressed; the menu still opens
 * @param {string}                    [menuLabel='More actions']  the arrow's name
 * @param {boolean}                   [menuTooltip=true]          the arrow's name shows on hover
 * @param {string}                    [placement='bottom-end']    where the menu opens
 * @param {string}                    [iconOnly]                  an icon in place of the label, for a tool's dock
 * @param {number}                    [iconSize]                  the size of that icon
 * @param {boolean}                   [filled=false]              both halves on a fill at rest
 * @param {boolean}                   [pressed]                   the icon split is on
 * @param {string}                    [tooltip]                   the main half's name on hover
 * @param {string}                    [shortcut]                  the main half's key, after its name on hover
 * @param {string}                    [tooltipPlacement]          where the names show
 * @param {string}                    [aria-label]                the main half's name, with `iconOnly`
 * @param {string}                    [className]                 extra classes
 */
export default function ButtonSplit({ children, icon, onClick, items = [], menu, groups, onSelect, variant, tone, size: sizeProp, disabled = false, menuLabel = 'More actions', menuTooltip = true, placement = 'bottom-end', className = '', onMenu, menuOpen, onRename, renameValue, iconOnly, iconSize, filled = false, pressed, tooltip, shortcut, tooltipPlacement, 'aria-label': ariaLabel }) {
  const size = sizeProp ?? (iconOnly ? 'md' : 'xs')
  const look = { variant: TONE_LOOK[tone], tone: TONE_LOOK[tone] ? undefined : tone }
  const [open, setOpen] = useState(false)
  const [renaming, setRenaming] = useState(false)
  const renamed = useRef(false)
  const rows = groups ?? (menu ? null : [items])
  const popover = usePopover({ open: open && !rows, onOpenChange: setOpen, placement, offset: 6, role: 'menu' })
  const close = () => setOpen(false)
  const anchor = useRef(null)
  const menuOfGroups = rows ? (
    <Menu aria-label={menuLabel} anchor={anchor} placement={placement} open={open} onOpenChange={setOpen} onSelect={groups ? onSelect : (row) => row.onPress?.()} groups={rows} />
  ) : null
  const panel = (
    <PopoverPanel popover={popover} panel={false} focus={false} lockScroll
      className="w-max bg-surface-secondary border border-ui-line rounded shadow-[var(--kol-menu-shadow)]">
      {menu?.(close)}
    </PopoverPanel>
  )
  if (iconOnly) {
    const sm = size === 'xs'
    const main = (
      <button type="button" aria-label={ariaLabel} aria-pressed={!!pressed} disabled={disabled} onClick={onClick}
        className={`kol-btn-split-main inline-flex ${sm ? 'size-6' : 'size-8'} shrink-0 items-center justify-center outline-none focus-visible:outline-solid focus-visible:outline-1`}>
        <IconLoader name={iconOnly} size={iconSize ?? (sm ? 16 : 22)} className="kol-icon-hairline shrink-0" />
      </button>
    )
    const lit = menuOpen ?? (!onMenu && open)
    const action = variant === 'action'
    const chevron = (
      <button type="button" aria-label={menuLabel} aria-expanded={!!lit} onClick={onMenu}
        className={`kol-btn-split-menu${lit ? ' is-open' : ''} inline-flex ${sm ? 'h-6' : 'h-8'} w-4 shrink-0 items-center justify-center outline-none focus-visible:outline-solid focus-visible:outline-1`}>
        <IconGlyph name="chevron-down" />
      </button>
    )
    return (
      <div className={`kol-btn-split--narrow kol-btn-split--icon${action ? ' kol-btn-split--action' : ''}${action && lit ? ' is-open' : ''}${pressed ? ' is-pressed' : ''}${filled ? ' is-filled' : ''} inline-flex shrink-0 gap-px ${className}`.trim()}>
        {tooltip ? <Tooltip label={tooltip} shortcut={shortcut} placement={tooltipPlacement}>{main}</Tooltip> : main}
        {onMenu
          ? <Tooltip asChild label={menuLabel} placement={tooltipPlacement}>{chevron}</Tooltip>
          : rows
            ? <span ref={anchor} className="inline-flex" onClick={() => setOpen((o) => !o)}><Tooltip asChild label={menuLabel} placement={tooltipPlacement}>{chevron}</Tooltip></span>
            : <span ref={popover.refs.setReference} {...popover.getReferenceProps()} className="inline-flex"><Tooltip asChild label={menuLabel} placement={tooltipPlacement}>{chevron}</Tooltip></span>}
        {!onMenu && (menuOfGroups ?? panel)}
      </div>
    )
  }
  if (onMenu || variant === 'joined') {
    const name = renameValue ?? (typeof children === 'string' ? children : '')
    const finish = (next) => {
      if (renamed.current) return
      renamed.current = true
      setRenaming(false)
      if (next != null && next.trim() && next.trim() !== name) onRename(next.trim())
    }
    const hide = renaming ? ' invisible' : ''
    const chevron = <Button {...look} size={size} iconOnly="chevron-down" onClick={onMenu} aria-label={menuLabel} aria-expanded={menuOpen == null ? undefined : !!menuOpen} className={`kol-btn-split-menu rounded-l-none${hide}`} />
    return (
      <div className={`kol-btn-split--narrow${menuOpen ? ' is-open' : ''} relative inline-flex shrink-0 ${className}`}>
        <Button {...look} size={size} iconLeft={icon} onClick={onRename ? () => { renamed.current = false; setRenaming(true) } : onClick} className={`rounded-r-none${hide}`}>{children}</Button>
        {menuTooltip ? <Tooltip asChild label={menuLabel}>{chevron}</Tooltip> : <InTooltip.Provider value>{chevron}</InTooltip.Provider>}
        {renaming && (
          <input autoFocus defaultValue={name} aria-label="Rename" onFocus={(e) => e.target.select()}
            onBlur={(e) => finish(e.target.value)}
            onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Enter') finish(e.currentTarget.value); else if (e.key === 'Escape') finish(null) }}
            className="absolute inset-0 size-full min-w-0 rounded-(--kol-radius-4) bg-transparent px-2 kol-mono-12 text-(--kol-surface-on-primary) outline-solid outline-1 -outline-offset-1 outline-(--kol-accent-primary)" />
        )}
      </div>
    )
  }
  const chevron = <Button {...look} size={size} iconOnly="chevron-down" aria-label={menuLabel} aria-expanded={open} className="kol-btn-split-menu rounded-l-none" />
  return (
    <div ref={rows ? anchor : undefined} className={`kol-btn-split--narrow${open ? ' is-open' : ''} relative inline-flex shrink-0 ${className}`.trim()}>
      <Button {...look} size={size} iconLeft={icon} disabled={disabled} onClick={onClick} className="min-w-0 rounded-r-none">{children}</Button>
      <span ref={rows ? undefined : popover.refs.setReference} {...(rows ? { onClick: () => setOpen((o) => !o) } : popover.getReferenceProps())} className="inline-flex">
        {menuTooltip ? <Tooltip asChild label={menuLabel}>{chevron}</Tooltip> : <InTooltip.Provider value>{chevron}</InTooltip.Provider>}
      </span>
      {menuOfGroups ?? panel}
    </div>
  )
}
