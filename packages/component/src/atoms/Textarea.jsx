
import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * Textarea — Multi-line text input. multi-line text atom built on the .kol-control shell with the
 * `--textarea` modifier (display: block).
 *
 *   variant="filled" (default) — persistent solid bg
 *   variant="ghost"            — legacy alias, resolves to outline
 *   variant="outline"          — bordered, transparent bg
 *   ONE TEXTAREA, ITS LOOK THE THEME'S (plan-2026-11-29-one-set-fold W2): the fill, the line, the padding, the type
 *                                and how it resizes are `--kol-textarea-*` (kol-theme kol-components-atoms.css); the
 *                                default theme leaves them unset (the grip below), `data-theme-variant="kolbox"` sets
 *                                kolbox's (the field, the one edge, 8 by 4 in, mono 12 / 16, native vertical resize, no
 *                                grip). `variant="kolbox"` is accepted and does nothing but keep its old rows, the
 *                                browser's own (its branch is in `_tmp/2026-11-29-one-set-fold/`).
 *   size="sm" / "md" (default) / "lg" — padding + type class
 *
 * Default rows = 3 (kept short — long content gets scrollbars instead of
 * dominating the panel). Resize is real (2026-07-08): native resize is
 * OFF (Firefox's built-in grip cannot be hidden any other way) and the
 * kol-icon-set-interface `resize-grip` icon IS the drag handle — corner drag,
 * min 120×40. One grip, every browser.
 *
 * The X-drag is container-clamped (2026-08-12, TextareaResizeClamp): the
 * width write caps at the parent's content width, so a drag can never
 * overflow the box the Textarea sits in. `axis` narrows the drag:
 *   axis="both" (default) — corner drag, clamped
 *   axis="y"              — height only; rail-mounted textareas have
 *                           nowhere meaningful to grow on X
 *
 * Controlled OR uncontrolled:
 *   - pass `value` + `onChange` for controlled,
 *   - pass `value` alone (no onChange) and we route through defaultValue.
 *
 * Pairs with `<Input>` for single-line.
 */

const SIZE_TYPE = { xs: 'kol-mono-8', sm: 'kol-mono-12', md: 'kol-mono-14', lg: 'kol-mono-16' }
/* the old theme words in `variant`: accepted, nothing but their old rows (W2, on the retirement ledger) */
const THEME_WORDS = ['kolbox', 'folio']

export default function Textarea({
  value,
  onChange,
  variant = 'filled',
  size = 'md',
  rows,
  axis = 'both',
  placeholder,
  disabled = false,
  className = '',
  ...props
}) {
  // ghost folds into outline (2026-07-08 chrome law): one secondary treatment. The theme words are nothing.
  const themeWord = THEME_WORDS.includes(variant)
  const resolvedVariant = variant === 'ghost' ? 'outline' : themeWord ? undefined : variant

  const wrapperCls = [
    'kol-control',
    'kol-textarea',
    resolvedVariant && `kol-control--${resolvedVariant}`,
    'kol-control--textarea',
    `kol-control-${size}`,
    SIZE_TYPE[size],
    'relative block w-full',
    className,
  ].filter(Boolean).join(' ')

  /* React requires controlled inputs (value + onChange) OR uncontrolled
   * (defaultValue only). Pick based on whether onChange was passed. */
  const valueProps = onChange
    ? { value: value ?? '', onChange }
    : { defaultValue: value ?? '' }

  return (
    <label className={wrapperCls} aria-disabled={disabled || undefined}>
      <textarea
        {...valueProps}
        rows={rows ?? (themeWord ? undefined : 3)}
        placeholder={placeholder}
        disabled={disabled}
        spellCheck={false}
        className="block w-full bg-transparent border-none outline-none text-auto"
        {...props}
      />
      <span
        aria-hidden="true"
        className="kol-textarea-resize-icon"
        onPointerDown={(e) => {
          // The grip IS the resize handle — corner drag (min 120×40).
          // Width lands on the shell, height on the textarea. The width
          // write is clamped to the parent's content width so an X-drag
          // can never overflow the container; the 120 floor wins if the
          // container is narrower than that.
          const shell = e.currentTarget.parentElement
          const ta = shell?.querySelector('textarea')
          if (!shell || !ta) return
          e.preventDefault()
          const startX = e.clientX
          const startY = e.clientY
          const startW = shell.offsetWidth
          const startH = ta.offsetHeight
          const parent = shell.parentElement
          let maxW = Infinity
          if (parent) {
            const pcs = getComputedStyle(parent)
            maxW = parent.clientWidth
              - parseFloat(pcs.paddingLeft) - parseFloat(pcs.paddingRight)
          }
          const move = (ev) => {
            if (axis !== 'y') {
              shell.style.width = `${Math.max(Math.min(startW + ev.clientX - startX, maxW), 120)}px`
            }
            ta.style.height = `${Math.max(startH + ev.clientY - startY, 40)}px`
          }
          const up = () => {
            window.removeEventListener('pointermove', move)
            window.removeEventListener('pointerup', up)
          }
          window.addEventListener('pointermove', move)
          window.addEventListener('pointerup', up)
        }}
      >
        <IconLoader name="resize-grip" size={12} />
      </span>
    </label>
  )
}
