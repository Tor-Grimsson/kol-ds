import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import { lookOfTone, warnOnce } from '../atoms/buttonOldNames.jsx'
import { InTooltip, Tooltip } from '../utilities/Popover.jsx'
import { useSplitMenu } from './splitMenu.jsx'
import ToolSplit from './ToolSplit.jsx'

const PLAIN = 'border! border-solid! border-transparent! not-focus-within:outline-none!'
const INK = '[&_.kol-input-icon]:text-(--kol-surface-on-primary)!'
const FIELD = {
  primary: `${PLAIN} ${INK} [--kol-input-bg:var(--kol-ui-field)]! hover:not-focus-within:[background-image:linear-gradient(var(--kol-fg-08)_0_0)]!`,
  secondary: `${PLAIN} ${INK} [--kol-input-bg:var(--kol-btn-strong-bg)]! hover:not-focus-within:[background-image:linear-gradient(var(--kol-fg-08)_0_0)]!`,
  inverse: `${PLAIN} [--kol-input-bg:var(--kol-surface-on-primary)]! hover:not-focus-within:[background-image:linear-gradient(color-mix(in_srgb,var(--kol-surface-on-flip)_16%,transparent)_0_0)]! [&_input]:text-(--kol-surface-primary)! [&_.kol-input-icon]:text-(--kol-surface-primary)!`,
  accent: `not-focus-within:outline-none! border-0! [--kol-input-bg:var(--kol-accent-primary)]! hover:not-focus-within:[background-image:linear-gradient(color-mix(in_srgb,var(--kol-surface-on-flip)_24%,transparent)_0_0)]! [&_input]:text-(--kol-accent-on-primary)! [&_.kol-input-icon]:text-(--kol-accent-on-primary)!`,
  danger: `${PLAIN} [--kol-input-bg:color-mix(in_srgb,var(--ui-error)_10%,transparent)]! hover:not-focus-within:[background-image:linear-gradient(color-mix(in_srgb,var(--ui-error)_6%,transparent)_0_0)]! [&_input]:text-(--ui-error)! [&_.kol-input-icon]:text-(--ui-error)!`,
  outline: `${INK} [--kol-input-bg:transparent]! hover:not-focus-within:[background-image:var(--kol-btn-hover-layer,none)]! hover:not-focus-within:outline-none! border! border-solid! border-(--kol-ui-line)!`,
  ghost: `${PLAIN} ${INK} [--kol-input-bg:transparent]! group-hover/split:not-focus-within:[--kol-input-bg:var(--kol-ui-field)]! group-[.is-open]/split:not-focus-within:[--kol-input-bg:var(--kol-ui-field)]! hover:not-focus-within:[background-image:var(--kol-btn-hover-layer,none)]!`,
}
const TYPING = 'focus-within:[--kol-input-bg:var(--kol-surface-primary)]! focus-within:[&_input]:text-(--kol-surface-on-primary)! focus-within:[&_.kol-input-icon]:text-(--kol-surface-on-primary)!'
const FIELD_SIZE = {
  xs: ['px-2.5!', 'pl-1.5! pr-2.5! [--kol-input-icon:var(--kol-glyph-adj-xs)]!', 'focus-within:pr-[calc(10px+var(--kol-btn-split-more))]! focus-within:-mr-(--kol-btn-split-more)!', '[--kol-btn-split-more:calc(var(--kol-size-xs)+1px)]', '[--kol-btn-split-more:calc(var(--kol-size-xs)-1px)]'],
  sm: ['px-3!', 'pl-2! pr-3! [--kol-input-icon:var(--kol-glyph-adj-sm)]!', 'focus-within:pr-[calc(12px+var(--kol-btn-split-more))]! focus-within:-mr-(--kol-btn-split-more)!', '[--kol-btn-split-more:calc(var(--kol-size-sm)+1px)]', '[--kol-btn-split-more:calc(var(--kol-size-sm)-1px)]'],
  md: ['px-3.5! [--kol-input-weight:var(--kol-ctl-weight)]!', '[--kol-input-weight:var(--kol-ctl-weight)]! pl-2.5! pr-3.5! [--kol-input-icon:var(--kol-glyph-adj-md)]!', 'focus-within:pr-[calc(14px+var(--kol-btn-split-more))]! focus-within:-mr-(--kol-btn-split-more)!', '[--kol-btn-split-more:calc(var(--kol-size-md)+1px)]', '[--kol-btn-split-more:calc(var(--kol-size-md)-1px)]'],
  lg: ['px-4! [--kol-input-weight:var(--kol-ctl-weight)]!', '[--kol-input-weight:var(--kol-ctl-weight)]! pl-3! pr-4! [--kol-input-icon:var(--kol-glyph-adj-lg)]!', 'focus-within:pr-[calc(16px+var(--kol-btn-split-more))]! focus-within:-mr-(--kol-btn-split-more)!', '[--kol-btn-split-more:calc(var(--kol-size-lg)+1px)]', '[--kol-btn-split-more:calc(var(--kol-size-lg)-1px)]'],
}
const fieldClass = (look, size, icon, typed) => {
  const [plain, lead, typing, more, moreLine] = FIELD_SIZE[size] ?? FIELD_SIZE.xs
  return `${icon ? lead : plain} ${typed ? `${TYPING} ${typing} ${look === 'outline' ? moreLine : more} not-focus-within:rounded-r-none!` : 'rounded-r-none!'} ${FIELD[look]}`
}

/**
 * ButtonSplit — A main action with a menu beside it. A main action with a menu of the others beside it.
 *
 * @param {ReactNode}                 children                    the main action's label
 * @param {string}                    [iconLeft]                  an icon before the label
 * @param {Function}                  onClick                     the main action
 * @param {Array}                     [items]                     the menu's rows, `{ label, onPress, disabled }` for each
 * @param {Function}                  [menu]                      `(close) => ReactNode`, your own menu in place of `items`
 * @param {Array}                     [groups]                    a Menu's groups, in place of `items`
 * @param {Function}                  [onSelect]                  `(row) => void`, a row picked from `groups`
 * @param {Function}                  [onMenu]                    the chevron's press, when you open the menu yourself
 * @param {boolean}                   [menuOpen]                  your menu is open; the chevron shows it
 * @param {Function}                  [onRename]                  `(text) => void`; the main half is a field; while you type it covers the chevron
 * @param {string}                    [renameValue]               the field's text; without `onRename` it can only be read
 * @param {string}                    [renameLabel='Rename']      the field's name
 * @param {string}                    [variant]                   the look of both halves, as a Button's
 * @param {boolean}                   [accent=false]              the chevron is blue while its menu is open, on primary, secondary, outline and ghost
 * @param {'xs'|'sm'|'md'|'lg'}       [size='xs']                 24, 28, 32 or 40 high
 * @param {boolean}                   [disabled=false]            neither half can be pressed
 * @param {string}                    [menuIcon='chevron-down'] the icon of the menu's half
 * @param {string}                    [menuLabel='More actions']  the chevron's name
 * @param {boolean}                   [menuTooltip=true]          the chevron's name shows on hover
 * @param {string}                    [placement='bottom-end']    where the menu opens
 * @param {string}                    [className]                 extra classes
 */
export default function ButtonSplit({ iconOnly, ...props }) {
  if (iconOnly) return <OldIconSplit icon={iconOnly} {...props} />
  return <WordSplit {...props} />
}

function OldIconSplit({ variant, 'aria-label': label, tooltip = false, ...props }) {
  warnOnce('ButtonSplit:iconOnly', 'ButtonSplit: iconOnly is now ToolSplit')
  return <ToolSplit variant={variant === 'action' ? 'action' : 'tool'} label={label} tooltip={tooltip} {...props} size={props.size === 'xs' ? 'xs' : 'md'} />
}

function WordSplit({ children, icon, iconLeft = icon, onClick, items, menu, groups, onSelect, variant: asked, joined, tone, accent = false, size = 'xs', disabled = false, menuIcon = 'chevron-down', menuLabel = 'More actions', menuTooltip = true, placement = 'bottom-end', className = '', onMenu, menuOpen, onRename, renameValue, renameLabel = 'Rename' }) {
  if (icon != null) warnOnce('ButtonSplit:icon', 'ButtonSplit: icon is now iconLeft')
  if (joined || asked === 'joined') warnOnce('ButtonSplit:joined', 'ButtonSplit: joined goes; onMenu alone says the menu is yours')
  const hosted = !!onMenu || joined || asked === 'joined'
  const look = (asked === 'joined' ? undefined : asked) ?? lookOfTone('ButtonSplit', tone)
  const own = useSplitMenu({ items, menu, groups, onSelect, label: menuLabel, placement, disabled })
  const open = hosted ? menuOpen : own.open
  const name = renameValue ?? (typeof children === 'string' ? children : '')
  const named = !!onRename || renameValue != null
  const fielded = named && (look ?? 'primary') in FIELD
  if (named && !fielded) warnOnce(`ButtonSplit:onRename:${look}`, `ButtonSplit: onRename has no field in the look "${look}"`)
  const line = look === 'outline' ? 'relative hover:z-1' : ''
  const half = { variant: look, size, disabled }
  const chevron = <Button {...half} iconOnly={menuIcon} onMouseDown={fielded ? (e) => e.preventDefault() : undefined} onClick={fielded ? (e) => { e.currentTarget.focus(); onMenu?.(e) } : onMenu} aria-label={menuLabel} aria-expanded={open == null ? undefined : !!open} className={`kol-btn-split-menu rounded-l-none ${fielded && onRename ? 'group-has-[input:focus]/split:pointer-events-none group-has-[input:focus]/split:opacity-0!' : ''} ${line} ${line && '-ml-0.5'} ${menuIcon === 'chevron-down' ? '' : '[&_svg]:rotate-none!'}`} />
  const trigger = menuTooltip ? <Tooltip asChild label={menuLabel}>{chevron}</Tooltip> : <InTooltip.Provider value>{chevron}</InTooltip.Provider>
  return (
    <div ref={hosted ? undefined : own.anchor} className={`group/split kol-btn-split--narrow${open ? ' is-open' : ''}${accent ? ' kol-btn-split--accent' : ''} relative inline-flex shrink-0 ${className}`.trim()}>
      {fielded
        ? <Input size={size} hug disabled={disabled} iconLeft={iconLeft} aria-label={renameLabel} value={name}
            onCommit={onRename && ((text) => text && onRename(text))} onFocus={(e) => { if (onRename) e.target.select(); if (open) { if (hosted) onMenu?.(e); else own.close() } }}
            className={`${fieldClass(look ?? 'primary', size, iconLeft, !!onRename)} ${line}`} />
        : <Button {...half} iconLeft={iconLeft} onClick={onClick} className={`rounded-r-none ${hosted ? '' : 'min-w-0'} ${line}`}>{children}</Button>}
      {hosted ? trigger : <span {...own.trigger} className="inline-flex">{trigger}</span>}
      {!hosted && own.panel}
    </div>
  )
}
