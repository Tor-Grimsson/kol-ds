import Button from '../atoms/Button.jsx'
import { Menu, flatGroups } from './Menu.jsx'

const tickedOf = (rows = []) => (flatGroups(rows) ?? []).flatMap((it) => (it?.items ? tickedOf(it.items) : it && !it.heading && (it.checked ?? it.check) ? [it.label] : []))

/**
 * MenuSelect: A button that opens actions and settings. A button that opens a menu of actions and of settings that tick or pick. The button keeps its own name.
 * Rows are Menu's: actions, `type: 'checkbox'` rows, `{ group, value, onChange, rows }` radio groups, headings, lines,
 * icons, shortcuts, `inset`, `disabled`, `tone: 'danger'` and `items` for a submenu. The values live in the rows.
 * `tickVariant` and `foot` are Menu's: `start` puts the ticks before the names, `checkbox` draws them as checkboxes at the end, and `foot` is one button under the rows.
 *
 * @param {boolean} [chevron=false] a small chevron after the name
 * @param {boolean} [showTicked=false] while a row is ticked the button takes the accent and reads what is ticked, the first and how many more, in place of its icon and name
 */
export function MenuSelect({ label, variant = 'primary', icon, iconOnly, avatar, size = 'md', items, align = 'start', minWidth = 192, chevron = false, showTicked = false, disabled, 'aria-label': ariaLabel, ...menu }) {
  const ticked = showTicked ? tickedOf(items) : []
  const lit = ticked.length > 0
  const words = lit ? <>{ticked[0]}{ticked.length > 1 ? ` +${ticked.length - 1}` : ''}</> : label
  const name = lit ? [ariaLabel ?? label, ticked.filter((t) => typeof t === 'string').join(', ')].filter(Boolean).join(': ') : iconOnly ? (ariaLabel ?? label) : undefined
  return (
    <Menu size={size} items={items} align={align} minWidth={minWidth} aria-label={ariaLabel ?? label} {...menu}
      trigger={({ open, props }) => avatar
        ? <button type="button" disabled={disabled} aria-label={ariaLabel ?? label} {...props} aria-expanded={open} className={`inline-flex rounded-full outline-offset-2 ${open ? 'outline-2 outline-(--kol-accent)' : ''}`}>{avatar}</button>
        : <Button variant={variant} size={size} iconLeft={iconOnly || lit ? undefined : icon} iconRight={chevron && !iconOnly ? 'chevron-down' : undefined} iconOnly={iconOnly} aria-label={name} disabled={disabled} {...props} aria-expanded={open} className={`kol-menu-select${lit ? ' kol-menu-select--ticked' : ''}${open ? ' kol-btn-pressed' : ''}`}>{iconOnly ? undefined : words}</Button>} />
  )
}

export default MenuSelect
