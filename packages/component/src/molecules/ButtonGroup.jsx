/**
 * ButtonGroup — A group of buttons in one layout. the one component for a group of buttons (plan-2026-11-06-buttons-page 2.7; the user,
 * 2026-11-06: *"button group CAN be segmented toggle … just by the fact it wraps multiple buttons"*).
 * Five layouts:
 *
 *   layout="row"    (default) — a responsive layout wrapper for a group of Buttons: stacked full-width on
 *                   mobile, a horizontal row from `sm` up, aligned left / center / right. Pure layout —
 *                   children compose at the call site and render as-is (nothing is cloned, no props
 *                   injected); all button behavior lives on each Button. `center` (default) hugs its
 *                   content and self-centers; `left` / `right` stay full-width block. Alignment classes
 *                   come from static lookup maps of complete literals — never interpolated — so
 *                   Tailwind's scanner sees them.
 *   layout="stack"  — the same wrapper, stacked at every width (the row's 8 stacked gap).
 *   layout="joined" — the segmented control (was `SegmentedToggle`, kept as its alias on the retirement
 *                   ledger): joined cells, no gap, built from `options` instead of children. See below.
 *   layout="wrap"   — the buttons 8 apart in a row that wraps to the next line when its column runs out, full
 *                   width (kolbox's rail rows, plan-2026-11-18-kolbox-system W31.2, 2026-11-18).
 *   layout="grid"   — two equal columns 8 apart, full width, so the longest label fits a narrow rail (kolbox's
 *                   Rolls and randomise rows). wrap and grid take no `align` or `title`; other props land on the box.
 *
 * row / stack props:
 * @param {'left'|'center'|'right'|'between'} align horizontal alignment + container layout mode (default 'center'); `between`
 *   (2026-11-12, plan-2026-11-12-one-header W6.1) sets the first button at the left and the last at the right — a window's
 *   Cancel · Export row
 * @param {string}    title     optional heading rendered above the group, authored at the call site
 * @param {string}    className extra container classes (appended) — note this lands on the OUTER
 *   container, not the flex row that carries the gap; the gap is responsive by default (8 stacked,
 *   16 as a row) rather than reachable, so there is nothing to reach for.
 * @param {ReactNode} children  the Buttons
 *
 * layout="joined" — N-way segmented control. A horizontal pick-one with no `variant` and no `tone` draws TabsRow's
 * track (2026-12-15); new code uses `TabsRow variant="track" choice`. The rest (vertical, an action strip, a set tone)
 * is joined cells sharing one outer stroke, thin dividers between them, the active cell on the strong field. Chrome comes from .kol-seg* in kol-theme (NOT Tailwind utilities —
 * those never generate from package sources).
 *
 *   <ButtonGroup layout="joined"
 *     value={current}
 *     onChange={setCurrent}
 *     options={[{ value, label }]}
 *   />
 *
 * Companion to `ViewToggle`:
 *   - ViewToggle (text)   — bare segmented buttons separated by gap; no shared shell.
 *   - ViewToggle (icon)   — inset-well row of square icon buttons.
 *   - ButtonGroup joined  — flat segmented strip with shared border + dividers.
 *
 * Labels accept any node — pass strings or inline SVG previews. Optional `ariaLabel` per option for
 * non-text labels.
 *
 * A11y: radiogroup/radio semantics with a roving tabindex — Tab enters the group on the active cell,
 * ←/→ (or ↑/↓) move selection + focus.
 *
 * Props (joined):
 *   value     — current option value. `null`/`undefined` = STATELESS mode
 *               (the segmented state law, 2026-08-12): role `group`, no
 *               aria-checked, no selected styling — a pure one-shot ACTION
 *               strip (canvas alignment, transform cluster); onChange is the
 *               action dispatch.
 *   onChange  — handler (newValue) => void
 *   options   — [{ value, label, ariaLabel?, tooltip?, disabled? }] — a cell whose label is not a string
 *               (a glyph) shows its `ariaLabel` as a KOL Tooltip; `tooltip` overrides it.
 *               `disabled` (kol-fxr 2026-10-09): the cell draws the family's disabled ink
 *               (`aria-disabled`, not the attribute — the tooltip still gives the reason),
 *               refuses the press, and ←/→ step over it. It may still be the current `value`
 *               (the ground changed under it): selected + disabled, no throw.
 *   variant   — 'default' — BORDERLESS (2026-10-29, the user: *"WE DONT USE BORDER, almost NEVER … DONT USE FUCKING
 *               BORDER unless I APPROVE it"*): the `sunken` tone, no outer stroke, the selected cell on the sunken
 *               ground. A choice is a Dropdown or text tabs first; a toggle that stays is this one |
 *               'outlined' (the old default: shared outer stroke + dividers, filled active cell — only where he has
 *               approved a border) | 'filled' (the state law's tiles: every
 *               cell a surface-secondary tile with 1px transparent gaps, NO
 *               outline shell; the inset ring marks ONLY the selected cell) |
 *               'tonal' (filled tiles, but the clicked cell marks itself by
 *               TONE — surface-tertiary fill, no ring; 2026-08-12).
 *               Every other variant renders at the SAME pinned button-ladder
 *               height (22/24/32/40) — icon or text, the box never moves.
 *   size      — mirrors Button exactly: 'sm' (24px, mono-12, 3/12 pad) |
 *               'md' (default, 32px, mono-14, 6/16 pad) | 'lg' (40px,
 *               mono-16, 8/20 pad). Same cell padding + mono type as the
 *               matching `.kol-btn-{sm,md,lg}`, so a segmented strip lines
 *               up with a Button of the same size.
 *   tone      — the ground (segmented-toggle-sunken-tone, kol-client-olina 2026-09-03: the one
 *               control ControlToneSunken skipped; kol-fxr and olina carried the same three CSS
 *               lines to fake it). `sunken` (alias `inverse`): shell border transparent, the
 *               selected cell on `--kol-surface-sunken` / `fg-96`, rest cells as the default paints
 *               them; `filled` and `tonal` keep their own selected law. Through `toneClass`, so a
 *               `kol-tone-sunken` wrapper reaches it too. Unset = inherit.
 *   vertical  — the cells stack in a column, each at the size's height, a rule between them (apps/chess's time
 *               control, plan-2026-12-13-chess-ui-match 3.5); ↑/↓ move as ←/→ do
 *   ariaLabel — accessible name for the group
 *   className — additional classes on the outer shell
 *   variant="icons" — the icon group (kolbox's IconGroup, a plain variant since plan-2026-11-29-one-set-fold W3 run 2):
 *               `options` `[{ icon, ariaLabel, pressed, onPress }]`, each its own action; `tone` unset (cells) or `sunken`
 *               (the track). Chrome in kol-theme `.kol-btn-group--icons`, its look `--kol-btn-group-*`
 *   variant="track" — a choice that stays, drawn on the tab track (TabsRow `variant="track"`'s sm track and cells):
 *               `options` `[{ value, label, disabled? }]`, the picked cell lit and aria-pressed, `ariaLabel` names it
 *   Folio's own segmented row and frameless tool row went to `_tmp/2026-11-29-one-set-fold/ButtonGroup.pre-w3b.jsx`
 */
import { Fragment } from 'react'
import { toneClass } from '../utilities/tone.js'
import { Tooltip } from '../utilities/Popover.jsx'
import Button from '../atoms/Button.jsx'
import { TabsTrack } from './TabsRow.jsx'

const CONTAINER = {
  left: 'flex flex-col w-full',
  center: 'flex sm:inline-flex flex-col w-full sm:w-auto sm:mx-auto',
  right: 'flex flex-col w-full',
  between: 'flex flex-col w-full',
}

const JUSTIFY = {
  left: 'sm:justify-start',
  center: 'sm:justify-center',
  right: 'sm:justify-end',
  between: 'sm:justify-between',
}

export default function ButtonGroup({ layout = 'row', align = 'center', title, className = '', children, ...joined }) {
  if (layout === 'joined') return <Joined className={className} {...joined} />
  if (layout === 'wrap' || layout === 'grid') {
    return <div className={`${layout === 'grid' ? 'grid grid-cols-2' : 'flex flex-wrap items-center'} w-full min-w-0 gap-2 ${className}`.trim()} {...joined}>{children}</div>
  }
  return (
    <div className={[CONTAINER[align] || CONTAINER.center, className].filter(Boolean).join(' ')}>
      {title && <h3 className="kol-sans-heading-05 text-emphasis mb-6">{title}</h3>}
      <div
        className={[
          layout === 'stack' ? 'flex flex-col gap-2' : 'flex flex-col gap-2 sm:flex-row sm:gap-4 sm:items-center',
          layout === 'stack' ? '' : JUSTIFY[align] || JUSTIFY.center,
        ].filter(Boolean).join(' ')}
      >
        {children}
      </div>
    </div>
  )
}

function JoinedIcons({ options, tone, className }) {
  const sunken = tone === 'sunken'
  return (
    <div className={`kol-btn-group--icons${sunken ? ' kol-btn-group--icons-sunken' : ' overflow-hidden'} inline-flex shrink-0 ${className}`}>
      {options.map(({ icon, ariaLabel, pressed, onPress, dividerBefore }) => (
        <Fragment key={ariaLabel}>
          {dividerBefore && <span aria-hidden="true" className="kol-btn-group-rule" />}
          {sunken
            ? <Button iconOnly={icon} aria-label={ariaLabel} aria-pressed={!!pressed} onClick={onPress} className="aspect-square h-full! w-auto!" />
            : <Button iconOnly={icon} aria-label={ariaLabel} pressed={pressed} onClick={onPress} />}
        </Fragment>))}
    </div>
  )
}

const JoinedTrack = ({ value, onChange, options, size, fill, ariaLabel, className }) => (
  <TabsTrack choice fill={fill} size={size} tabs={options} value={value} onChange={onChange} ariaLabel={ariaLabel} className={className} />
)

function Joined({ value, onChange, options = [], variant: variantProp = 'default', size = 'md', tone = 'default', vertical = false, ariaLabel, className = '' }) {
  const variant = variantProp
  if (variant === 'icons') return <JoinedIcons options={options} tone={tone} className={className} />
  if (variant === 'track') return <JoinedTrack value={value} onChange={onChange} options={options} ariaLabel={ariaLabel} className={className} />
  const cellType = `kol-control-${size}`
  const stateless = value == null
  if (variant === 'default' && tone === 'default' && !vertical && !stateless) {
    return <JoinedTrack value={value} onChange={onChange} options={options} size={size === 'lg' ? 'md' : 'sm'} fill={/(^|\s)w-full(\s|$)/.test(className) ? undefined : false} ariaLabel={ariaLabel} className={className} />
  }
  const focusIdx = Math.max(0, options.findIndex((opt) => opt.value === value))

  const handleKeyDown = (e) => {
    if (stateless) return
    const dir = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]
    if (!dir || !options.length) return
    e.preventDefault()
    let next = focusIdx
    for (let step = 0; step < options.length; step++) {
      next = (next + dir + options.length) % options.length
      if (!options[next].disabled) break
    }
    if (options[next].disabled) return
    onChange?.(options[next].value)
    e.currentTarget.children[next]?.focus()
  }

  return (
    <div
      role={stateless ? 'group' : 'radiogroup'}
      aria-label={ariaLabel}
      aria-orientation={vertical ? 'vertical' : undefined}
      onKeyDown={handleKeyDown}
      className={[
        'kol-seg',
        (variant === 'filled' || variant === 'tonal') && 'kol-seg--filled',
        variant === 'tonal' && 'kol-seg--tonal',
        size !== 'md' && `kol-seg--${size}`,
        vertical && 'kol-seg--vertical',
        toneClass(tone),
        className,
      ].filter(Boolean).join(' ')}
    >
      {options.map((opt, i) => {
        const isActive = !stateless && opt.value === value
        return (
          <Tooltip key={opt.value} asChild label={opt.tooltip ?? (typeof opt.label === 'string' ? null : opt.ariaLabel)}>
          <button
            type="button"
            role={stateless ? undefined : 'radio'}
            aria-checked={stateless ? undefined : isActive}
            aria-label={opt.ariaLabel}
            aria-disabled={opt.disabled || undefined}
            tabIndex={stateless ? 0 : (i === focusIdx ? 0 : -1)}
            onClick={opt.disabled ? undefined : () => onChange?.(opt.value)}
            className={['kol-seg-cell', cellType, isActive && 'is-active'].filter(Boolean).join(' ')}
          >
            {opt.label}
          </button>
          </Tooltip>
        )
      })}
    </div>
  )
}
