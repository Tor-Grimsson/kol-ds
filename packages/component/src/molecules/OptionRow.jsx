/**
 * OptionRow — One row in a list you move through. one row in a list you move through: the search modal's results, a browser's rows, a
 * dropdown's options. Lifted out of ShellSearchOverlay (2026-09-30), where it was hand-rolled next to
 * DropdownTagFilter's, FieldRow's and ColumnBrowser's own — four rows for one job.
 *
 * The box is the control's: `min-h` on the --kol-ctl-* ramp (22 · 24 · 32 · 40) with a 1px
 * transparent ring, so a row lines up with the field or button beside it at the same size.
 *
 * States, strongest first:
 *   selected — the picked item: the tone's PRESSED fill (white in dark, as the grid's picked name)
 *   active   — the keyboard cursor / hover: the tone fill, full ink
 *   trail    — on the path to the picked item (a browser's parent folders): oq-08
 *
 * Renders no role — the caller owns the list semantics (`role="option"`, `aria-selected`, ids)
 * and passes them through `...rest`.
 *
 * @param {'xs'|'sm'|'md'|'lg'} size   the control ramp step
 * @param {string}    type     a type class instead of the ramp's (file lists: `kol-item-name`)
 * @param {string}    icon     kol-icons name, drawn in oq (icons-use-oq law)
 * @param {ReactNode} leading  anything else in the icon column (a check, a thumb) — wins over icon; hidden from a screen
 *                             reader unless `leadingLabelled`
 * @param {boolean}   leadingLabelled `leading` holds a control or a named mark (a ToggleCheckbox, a layer's named mark): it
 *                             stays in the accessibility tree (OptionRowLeadingReachable, kol-fxr 2026-12-03)
 * @param {number}    height   a row off the ramp, its whole height in px, border inside it, no vertical padding: 28 (the
 *                             type lab's layer rows), 56 (the media picker's phone list, a 40 picture as `leading`), 24
 *                             with a 24 control as `leading` (OptionRowFitsControl24, kol-fxr 2026-12-03); wins over `size`'s height
 * @param {ReactNode} label
 * @param {ReactNode} hint     secondary text — beside the label, right-aligned on its baseline
 * @param {ReactNode} description a second line under the label, muted, truncating (kol-fxr's file rows, 2026-12-03)
 * @param {ReactNode} trailing right-aligned (a shortcut, a count, a menu button)
 * @param {string}    as       element to render (`div` · `button` · `li`)
 * @param {boolean}   hover    false = hover paints nothing (the media browser's ruling, 2026-09-02)
 * @param {boolean}   muted    a row that is there but not the point (fg-48)
 * @param {boolean}   disabled a row that is there but cannot be picked: the disabled opacity, no
 *                             hover, not-allowed — the caller keeps it out of its keyboard order
 *
 * ITS LOOK A THEME MAY SET (OptionRowKolboxSelectedAndDescription, kol-fxr 2026-12-03): `--kol-option-row-*` (kol-theme
 * kol-components-molecules.css), each read before the value the row always drew: xs height, side padding, the type (the
 * row's own rule, `.kol-option-row-type`, when no `type` is passed), the ink, muted ink, hover, active and selected fills.
 * kolbox: 24, 8 in, the UI text, the field on hover and active, selected the accent tint with the accent ink.
 * The hint's type and ink (`--kol-option-row-hint-*`, its own rule `.kol-option-row-hint`, unset the mono 12 at fg-48), lg's
 * vertical pad (`--kol-option-row-py-lg`, unset 10) and the leading column (`--kol-option-row-lead-w` / `-lead-mr` on
 * `.kol-option-row--<size>`, unset the mark's own width). kolbox, Figma's search panel (OptionRowAndTagSearchRows, kol-fxr
 * 2026-12-04): the hint in the row's type at fg-72; lg pad 7, so a 24 chip makes 40 and two lines 48; lg's mark in a 24
 * column, the label 12 after it; a `Tag` in a row 24 high, 8 a side, corners 6, the field fill, the row's type as written.
 *
 * `ROW_HEIGHT` / `ROW_TYPE` / `ROW_FILL` are exported for a row that cannot take this anatomy (the
 * media rows view's table row: twisty, drag hit, columns) — it still sits on the same ramp and fills.
 */
import { IconLoader } from '@kolkrabbi/kol-icons'
import { glyphSize } from '../hooks/glyphLadders.js'

/* the box: min-height on the ramp, and a pad that lands one line of the step's type exactly on it —
 * xs 2+1+16+1+2 = 22 · sm 3+1+16+1+3 = 24 · md 6+1+18+1+6 = 32 · lg 10+1+18+1+10 = 40 */
export const ROW_HEIGHT = {
  xs: 'min-h-[var(--kol-option-row-h-xs,var(--kol-size-xs))] py-0.5',
  sm: 'min-h-[var(--kol-ctl-sm)] py-[3px]',
  md: 'min-h-[var(--kol-option-row-h-md,var(--kol-ctl-md))] py-[var(--kol-option-row-py-md,0.375rem)]',
  lg: 'min-h-[var(--kol-ctl-lg)] py-[var(--kol-option-row-py-lg,10px)]',
}
export const ROW_TYPE = { xs: 'kol-mono-12', sm: 'kol-mono-12', md: 'kol-mono-14', lg: 'kol-mono-14' }

const TONE = 'bg-[var(--kol-option-row-hover-bg,var(--kol-tone-bg,var(--kol-surface-secondary)))]'
/* SELECTED IS THE TONE'S PRESSED STATE (user 2026-09-30: *"use white as focused item like grid
 * already does"*) — `--kol-tone-pressed-*`, the fill a pressed button takes; outside a tone, the
 * same surface-on-primary / surface-primary pair the grid's picked name paints. */
export const ROW_FILL = {
  selected: 'bg-[var(--kol-option-row-selected-bg,var(--kol-tone-pressed-bg,var(--kol-surface-on-primary)))] text-[var(--kol-option-row-selected-fg,var(--kol-tone-pressed-fg,var(--kol-surface-primary)))]',
  active: 'bg-[var(--kol-option-row-active-bg,var(--kol-tone-bg,var(--kol-surface-secondary)))] text-fg',
  trail: 'bg-ui-field-hover text-fg',
}

export default function OptionRow({
  as: Tag = 'div',
  size = 'md',
  type,
  active = false,
  selected = false,
  trail = false,
  hover = true,
  muted = false,
  disabled = false,
  icon,
  leading,
  leadingLabelled = false,
  height,
  label,
  hint,
  description,
  trailing,
  className = '',
  children,
  ...rest
}) {
  const state = disabled ? 'text-strong opacity-[var(--kol-opacity-disabled)]'
    : selected ? ROW_FILL.selected : active ? ROW_FILL.active : trail ? ROW_FILL.trail
    : `${muted ? 'text-[var(--kol-option-row-muted,var(--kol-fg-48))]' : 'text-[var(--kol-option-row-ink,var(--kol-fg-80))]'}${hover ? ` hover:${TONE}` : ''}`
  const lead = leading ?? (icon && <IconLoader name={icon} size={glyphSize(size)} />)
  return (
    <Tag
      className={`kol-option-row kol-option-row--${size} flex items-center gap-2 px-[var(--kol-option-row-px,16px)] border border-transparent ${height ? '' : ROW_HEIGHT[size] ?? ROW_HEIGHT.md} rounded-[var(--kol-radius-4)] ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} text-left ${type ?? `kol-option-row-type${size === 'md' || size === 'lg' ? ' kol-option-row-type--14' : ''}`} transition-colors ${state} ${className}`.trim()}
      {...rest}
      style={height ? { height, ...rest.style } : rest.style}
    >
      {/* the glyph takes the row's ink when selected — a grey mark on a white fill reads as a hole */}
      {lead && <span aria-hidden={leadingLabelled ? undefined : 'true'} className={`kol-option-row-lead flex shrink-0${selected ? '' : ' text-oq-48'}`}>{lead}</span>}
      {/* ONE LINE (user 2026-09-30): the hint sits beside the label on its baseline, right-aligned,
       * so the names read as one column and a long name never pushes the path around */}
      <span className="flex flex-1 items-baseline gap-3 min-w-0">
        {description != null ? (
          <span className="flex min-w-0 flex-col">
            <span className="truncate">{label ?? children}</span>
            <span className={`truncate${selected ? ' opacity-60' : ' text-[var(--kol-option-row-muted,var(--kol-fg-48))]'}`}>{description}</span>
          </span>
        ) : <span className="truncate">{label ?? children}</span>}
        {hint && <span className={`kol-option-row-hint ml-auto truncate${selected ? ' opacity-60' : ' text-[var(--kol-option-row-hint-ink,var(--kol-fg-48))]'}`}>{hint}</span>}
      </span>
      {trailing && <span className="flex shrink-0 items-center">{trailing}</span>}
    </Tag>
  )
}
