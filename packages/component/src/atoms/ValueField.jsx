import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * ValueField — A read-only value in a field's capsule. `○ Open` (float-everything W3 row 45, 2026-11-04 — the
 * exploration's task status). Redrawn on KOL's tokens 2026-12-13, plan-2026-12-13-component-families 6.1: a field's
 * shape — the control height (`--kol-size-*`), radius 4, the field fill, the control's padding and text (`--kol-ctl-*`)
 * — with no input in it: a value the row shows and the user does not type (a status, a kind, an owner). A glyph before
 * it (`icon`, 14, oq-64) or any node (`prefix`). Sizes are the one control ladder.
 *
 * @param {ReactNode} children   the value
 * @param {string} [icon]        a kol-icons name before the value
 * @param {ReactNode} [prefix]   a node before the value, in place of `icon`
 * @param {'sm'|'md'|'lg'} [size]  the control step (default md)
 * @param {string} [className]
 */
const H = { sm: 'h-(--kol-size-sm) px-(--kol-ctl-px-sm) text-(length:--kol-ctl-text-sm)', md: 'h-(--kol-size-md) px-(--kol-ctl-px-md) text-(length:--kol-ctl-text-md)', lg: 'h-(--kol-size-lg) px-(--kol-ctl-px-lg) text-(length:--kol-ctl-text-lg)' }

export default function ValueField({ children, icon, prefix, size = 'md', className = '', ...rest }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-(--kol-radius-4) bg-ui-field font-(family-name:--kol-ctl-font) font-(--kol-ctl-weight) leading-none text-fg-emphasis ${H[size] ?? H.md} ${className}`.trim()} {...rest}>
      {prefix ?? (icon && <IconLoader name={icon} size={14} className="text-oq-64" />)}
      {children}
    </span>
  )
}
