/**
 * SizeChip — A task's size as one letter. `S · M · B` (float-everything W2 row 32, 2026-11-04 — the exploration's
 * task size). Redrawn on KOL's tokens 2026-12-13, plan-2026-12-13-component-families 6.1: a 32 × 28 tile on the field
 * fill (`bg-ui-field`) at radius 4, the letter in `kol-mono-12` (the Style's face) at fg-64; `active` lifts it
 * on fg-16 at the emphasis ink; with `onClick` it is a button, so a row of three is a pick.
 *
 * @param {string} children      the letter (`S`)
 * @param {boolean} [active]
 * @param {Function} [onClick]   makes it a <button>
 * @param {string} [className]
 */
export default function SizeChip({ children, active = false, onClick, className = '', ...rest }) {
  const El = onClick ? 'button' : 'span'
  return (
    <El
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-pressed={onClick ? active : undefined}
      className={`inline-flex h-7 w-8 shrink-0 items-center justify-center rounded-(--kol-radius-4) kol-mono-12 leading-none transition-colors ${active ? 'bg-ui-field-strong text-fg-emphasis' : 'bg-ui-field text-body'} ${onClick ? 'cursor-pointer hover:text-fg-emphasis outline-none focus-visible:[box-shadow:0_0_0_2px_var(--kol-focus-ring)]' : ''} ${className}`.replace(/\s+/g, ' ').trim()}
      {...rest}
    >
      {children}
    </El>
  )
}
