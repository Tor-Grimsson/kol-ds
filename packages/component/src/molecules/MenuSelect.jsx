import Button from '../atoms/Button.jsx'
import { Menu } from './Menu.jsx'

/**
 * MenuSelect — A button that opens actions and settings. A button that opens a menu of actions and of settings that tick or pick. The button keeps its own name.
 * Rows are Menu's: actions, `type: 'checkbox'` rows, `{ group, value, onChange, rows }` radio groups, headings, lines,
 * icons, shortcuts, `inset`, `disabled`, `tone: 'danger'` and `items` for a submenu. The values live in the rows.
 */
export function MenuSelect({ label, variant = 'primary', icon, iconOnly, avatar, size = 'md', items, align = 'start', minWidth = 192, disabled, 'aria-label': ariaLabel, ...menu }) {
  return (
    <Menu size={size} items={items} align={align} minWidth={minWidth} aria-label={ariaLabel ?? label} {...menu}
      trigger={({ open, props }) => avatar
        ? <button type="button" disabled={disabled} aria-label={ariaLabel ?? label} {...props} aria-expanded={open} className={`inline-flex rounded-full outline-offset-2 ${open ? 'outline-2 outline-(--kol-accent)' : ''}`}>{avatar}</button>
        : <Button variant={variant} size={size} iconLeft={iconOnly ? undefined : icon} iconOnly={iconOnly} aria-label={iconOnly ? (ariaLabel ?? label) : undefined} disabled={disabled} {...props} aria-expanded={open} className={`kol-menu-select${open ? ' kol-btn-pressed' : ''}`}>{iconOnly ? undefined : label}</Button>} />
  )
}

export default MenuSelect
