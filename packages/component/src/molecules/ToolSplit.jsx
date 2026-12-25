import { cloneElement, isValidElement } from 'react'
import ButtonBase from '../atoms/ButtonBase.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { useSplitMenu } from './splitMenu.jsx'

/**
 * ToolSplit — A tool with its others under a chevron. A tool or an icon action, with a narrow chevron that opens the others when it has any.
 *
 * Give it no menu and it is the icon alone. Other props go on the icon's button.
 *
 * @param {string|ReactNode}    icon                        the icon, by name or an IconLoader of your own
 * @param {string}              label                       its name
 * @param {Function}            onClick                     the tool or the action
 * @param {'tool'|'action'}     [variant='tool']            `tool` lights the half under the pointer; `action` lights both
 * @param {boolean}             [filled=false]              a fill at rest
 * @param {boolean}             [pressed]                   the tool in use, in the accent
 * @param {boolean}             [lit=false]                 a switch that is on, in grey
 * @param {boolean}             [accent=false]              the chevron is blue while its menu is open, in place of grey
 * @param {'left'|'right'}      [join]                      the side that meets a neighbour, so two read as one
 * @param {Array}               [items]                     the menu's rows, `{ label, onPress, disabled }` for each
 * @param {Function}            [menu]                      `(close) => ReactNode`, your own menu in place of `items`
 * @param {Array}               [groups]                    a Menu's groups, in place of `items`
 * @param {Function}            [onSelect]                  `(row) => void`, a row picked from `groups`
 * @param {Function}            [onMenu]                    the chevron's press, when you open the menu yourself
 * @param {boolean}             [menuOpen]                  your menu is open; the chevron shows it
 * @param {'xs'|'md'}           [size='md']                 24 high with a 16 icon, or 32 with a 22 one
 * @param {number}              [iconSize]                  another size for the icon
 * @param {boolean}             [disabled=false]            neither half can be pressed
 * @param {string}              [menuLabel='More actions']  the chevron's name
 * @param {string}              [placement='bottom-end']    where the menu opens
 * @param {ReactNode}           [tooltip]                   shown on hover in place of `label`; `false` for none
 * @param {string|string[]}     [shortcut]                  its key, after the name on hover
 * @param {string}              [tooltipPlacement]          where the names show
 * @param {string}              [className]                 extra classes
 */
export default function ToolSplit({ icon, label, onClick, variant = 'tool', filled = false, pressed = false, lit = false, accent = false, join, items, menu, groups, onSelect, onMenu, menuOpen, size = 'md', iconSize, disabled = false, menuLabel = 'More actions', placement = 'bottom-end', tooltip = label, shortcut, tooltipPlacement, className = '', ...rest }) {
  const own = useSplitMenu({ items, menu, groups, onSelect, label: menuLabel, placement, disabled })
  const more = !!(onMenu || menu || groups || items?.length)
  const open = more && !!(menuOpen ?? (!onMenu && own.open))
  const small = size === 'xs'
  const action = variant === 'action'
  const looks = [action && 'kol-btn-split--action', action && open && 'is-open', !more && 'kol-btn-split--single', accent && 'kol-btn-split--accent', pressed && 'is-pressed', lit && 'is-lit', filled && 'is-filled', join === 'left' && 'is-join-left', join === 'right' && 'is-join-right']
  const glyph = { size: iconSize ?? (small ? 16 : 22), className: 'kol-icon-hairline shrink-0' }
  const main = (
    <ButtonBase hover={false} aria-label={label} aria-pressed={!!(pressed || lit)} disabled={disabled} onClick={onClick} {...rest}
      className={`kol-btn-split-main inline-flex ${small ? 'size-6' : 'size-8'} shrink-0 items-center justify-center`}>
      {isValidElement(icon) ? cloneElement(icon, glyph) : <IconLoader name={icon} {...glyph} />}
    </ButtonBase>
  )
  const chevron = more && (
    <Tooltip asChild label={menuLabel} placement={tooltipPlacement}>
      <ButtonBase hover={false} aria-label={menuLabel} aria-expanded={open} disabled={disabled} onClick={onMenu}
        className={`kol-btn-split-menu${open ? ' is-open' : ''} inline-flex ${small ? 'h-6' : 'h-8'} w-4 shrink-0 items-center justify-center`}>
        <IconGlyph name="chevron-down" />
      </ButtonBase>
    </Tooltip>
  )
  const keys = Array.isArray(shortcut) ? shortcut.join('') : shortcut
  return (
    <div className={`kol-btn-split--narrow kol-btn-split--icon ${looks.filter(Boolean).join(' ')} inline-flex shrink-0 gap-px ${className}`.trim()}>
      {tooltip ? <Tooltip label={tooltip} shortcut={keys} placement={tooltipPlacement}>{main}</Tooltip> : main}
      {more && (onMenu ? chevron : <span {...(own.anchor && { ref: own.anchor })} {...own.trigger} className="inline-flex">{chevron}</span>)}
      {more && !onMenu && own.panel}
    </div>
  )
}
