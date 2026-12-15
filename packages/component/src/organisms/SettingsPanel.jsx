import { Children, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import CloseButton from '../molecules/CloseButton.jsx'
import Divider from '../atoms/Divider.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import ToggleSwitch from '../atoms/ToggleSwitch.jsx'
import Rail from './Rail.jsx'
import FullscreenOverlay from '../molecules/FullscreenOverlay.jsx'
import ModalShell from '../molecules/ModalShell.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { RailHeader } from './RailKit.jsx'

/**
 * SettingsPanel — Settings beside the thing they change. a settings surface for the thing you are looking at: you
 * change how a list looks WHILE looking at it, so it is a slide-over (or an
 * overlay), never a route (SettingsPanel, kol-r2b2 2026-08-26 — the
 * per-bucket display settings: kinds allow-list, structure, loading, layout).
 *
 * TWO PRESENTATIONS, ONE ANATOMY (the user's ask): `variant="rail"` is a
 * right-anchored rail over a scrim, `variant="overlay"` the same content
 * centred. Only the shell differs; header · intro · sections · footer are the
 * same nodes in both. Neither shell is built here — the rail IS `Rail`
 * (scrim, Escape, focus trap, scroll lock, focus return, the × control) and
 * the overlay IS FullscreenOverlay (scrim, Escape, backdrop dismiss, scroll
 * lock, the corner ×). The source had none of that: scrim click was the only
 * exit, no Escape, no trap, no lock, and a hand-typed `rgba(0,0,0,0.6)` scrim
 * where the DS already owned one.
 *
 * The CONTROLS are the DS controls, not the source's word-buttons: a switch
 * row is `ToggleSwitch`, a choice row is a `Dropdown` (2026-08-27) — the source's
 * segmented variant was flagged by the user as the thing to fix here, not to
 * copy. Sections are the DS `Section` (pass `divided` on every one and the
 * hairline lands between siblings on its own).
 *
 * Text casing is authored at the call site (no text-transform) — the source
 * mixed `Show kinds` / `on` / `grid` in one panel; write them how they should read.
 *
 * @param {boolean}  open      mounted and shown (default true — the parent
 *                             usually conditionally renders it)
 * @param {'rail'|'overlay'} variant  presentation — `rail` (default) or `overlay`, the only two names (user 2026-10-18);
 *                                     `drawer` is the old name of `rail`, still accepted
 * @param {'app'|'site'} tier   THE RAIL'S TIER (RailKit, kol-monitor 2026-10-24; default `app`): its width and padding are
 *                            the tier's tokens, the same the page rails read — `app` 320, `site` 380, the overlay inset.
 *                            The 380 of 2026-08-27 is the site tier's; an app's settings rail is as wide as its other rails
 * @param {'settings'|'page'} role  THE RAIL'S ROLE (RailRoles, 2026-10-25; default `settings`): `page` for a page's own settings rail
 *                            (monitor's Stage, Rack — H), which is this same shell under the page's key; `Rail role` carries it
 * @param {number|string} width  width — overrides the tier's for the rail; the ⌘K overlay's 32rem for the overlay
 * @param {string}   title     header line 1
 * @param {string}   subtitle  header line 2 (the approved drawer passes none)
 * @param {string}   intro     a note under the header (the approved drawer passes none)
 * @param {Function} onClose   × · scrim · Escape
 * @param {ReactNode} footer   the foot slot — `SettingsFooter` is the default shape
 * @param {ReactNode} headerActions  controls on the header line, before the × (the file rail's edit pencil, 2026-10-23)
 * @param {boolean}  backdrop  the rail's scrim — unset, THE ROLE decides (review 2, 2026-10-25: `settings` dims and locks the page,
 *                            `page` does not — *"H does not include dark overlay, that is only settings"*). `false`
 *                            is the Rail's own: the panel alone, no scrim, no scroll lock, no focus trap — a PAGE-LEVEL rail
 *                            over a live page, the bottom rail's setup (SettingsPanelBackdrop, kol-monitor 2026-10-24: the
 *                            rack's and the stage's settings open over the running picture and its keys keep working).
 *                            `rail` only; the overlay keeps its scrim
 * @param {'over'|'push'} mode  the Rail's own (default `over`): `over` slides over the page, `push` sits in the layout and
 *                            pushes it — inline, no scrim, no trap. Forwarded with `backdrop` (same ticket); `rail` only
 * @param {ReactNode} children the sections
 */
export default function SettingsPanel({
  open = true,
  variant = 'rail',
  tier = 'app',
  role = 'settings',
  width: widthProp,
  title,
  subtitle,
  intro,
  onClose,
  footer,
  headerActions,
  backdrop,
  mode = 'over',
  children,
  className = '',
}) {
  const header = <RailHeader title={title} subtitle={subtitle} actions={headerActions} />
  const body = (
    <>
      {intro && <p className="kol-mono-12 text-meta">{intro}</p>}
      <div className="flex flex-col gap-5">{children}</div>
    </>
  )

  if (variant === 'overlay') {
    if (!open) return null
    const width = widthProp ?? 'min(32rem, calc(100vw - 32px))'
    return (
      <FullscreenOverlay open scrim closeButton={false} onClose={onClose}>
        <ModalShell
          className={`p-[var(--kol-pad-overlay)] ${className}`}
          style={{ width: typeof width === 'number' ? `${width}px` : width, maxWidth: '100%', maxHeight: '85vh', overflowY: 'auto' }}
          header={(
            <div className="mb-6 flex items-center gap-4">
              <div className="min-w-0 flex-1">{header}</div>
              <CloseButton onClick={onClose} hover={false} className="shrink-0" />
            </div>
          )}
        >
          <div className="flex flex-col gap-4"><Divider />{body}{footer && <div className="mt-2">{footer}</div>}</div>
        </ModalShell>
      </FullscreenOverlay>
    )
  }

  const width = widthProp
  return (
    <Rail role={role} open={open} onClose={onClose} side="right" variant={tier} width={width} header={header} className={className} edge={false} shadow={false} closeHover={false} backdrop={backdrop} mode={mode}
      footer={footer}>
      <div className="flex flex-col gap-4">{body}</div>
    </Rail>
  )
}

/**
 * SettingsRow — One labelled setting. a `LabeledControl horizontal` (SettingsPanelApproved, 2026-08-27):
 * uppercase label (`kol-helper-10` tracked, meta ink) in a 160px column, the
 * control fills the rest. A switch sits at the far right (`align="end"`, the
 * default); a dropdown fills the row (`align="fill"`). No hint sentences on the
 * page — `hint` rides the control's DS `Tooltip` (a native `title` until
 * 2026-09-22, kol-client-olina). `labelWidth="auto"` passes through
 * to LabeledControl: the label flexes and truncates, the control hugs — for a
 * row living in a column narrower than the 160px label default
 * (SettingsShortcutsComboOverflow, kol-monitor 2026-09-01). `text` is a row whose value is text — the same label,
 * on the baseline, as tall as its text (LabeledControl's `text`; SettingsRowMonoBaseline, kol-monitor 2026-10-18).
 * `stack` puts the label ABOVE the value, both at the row's start — a dated entry read as a bulletin (metric's
 * Deploys tab, Round 3 2026-10-31: *"date above the text"*); `labelWidth` and `align` do nothing there.
 */
export function SettingsRow({ label, hint, align = 'end', labelWidth = 160, text = false, stack = false, children }) {
  if (stack) align = 'fill'
  return (
    <LabeledControl className="kol-settings-row" horizontal={!stack} text={text} label={label} labelWidth={labelWidth}>
      {hint
        ? <Tooltip label={hint} triggerClassName={`flex min-h-6 items-center w-full ${align === 'fill' ? '' : 'justify-end'}`.trim()}>{children}</Tooltip>
        : <span className={`flex min-h-6 items-center w-full ${align === 'fill' ? '' : 'justify-end'}`.trim()}>{children}</span>}
    </LabeledControl>
  )
}

/** SettingsSwitch — An on/off setting. the row's on/off control: the DS ToggleSwitch, bare, sm.
 *  `disabledHint` rides a DS `Tooltip` so a switch that cannot act says why;
 *  inside a row's `hint` it wins while hovered, as the native `title` did. */
export function SettingsSwitch({ on = false, onChange, disabled = false, disabledHint, label, title }) {
  const tip = title ?? (disabled ? disabledHint : undefined)
  const toggle = (
    <ToggleSwitch
      size="sm"
      checked={on}
      onChange={onChange}
      disabled={disabled}
      aria-label={label}
    />
  )
  return tip ? <Tooltip label={tip}>{toggle}</Tooltip> : toggle
}

/** LabeledControlSection — A section of controls, titled or not. a section of LabeledControls: the EYEBROW
 *  (`kol-eyebrow text-strong`) standing apart from the rows (gap-3), the rows in
 *  their own stack — `rowGap` 1 for switch rows (24 tall already), 2 for
 *  dropdown rows. `divided` = a hairline above (between sections).
 *  Was `SettingsSection` until 2026-08-27 (LabeledControlSection, kol-r2b2 —
 *  user ruling: it named the place it was first used, not what it is; kol-fxr
 *  took it for a params rail the same day). RENAMED, NO ALIAS — the render is
 *  the 0.104.0 locked composition, untouched.
 *  Label optional (variant="inspector" took in `InspectorSection`). Renamed `LabeledControlSection` on
 *  2026-12-13 and named back the same day on his word ("I only know it as LabeledControlSection");
 *  `LabeledControlSection` is an alias on the retirement ledger.
 */
const SETTINGS_GAP = { 3: 'gap-3', 4: 'gap-4', settings: 'gap-[7px]' }
function ControlSectionRail({ label, end, editor = false, collapsible = false, defaultOpen = true, className = '', children }) {
  const rows = Children.toArray(children)
  const [collapsed, setCollapsed] = useState(!defaultOpen)
  const folds = collapsible && rows.length > 0
  const open = rows.length > 0 && !(folds && collapsed)
  const head = Boolean(label || end)
  const toggle = () => setCollapsed((c) => !c)
  return (
    <section
      className={`kol-section--rail relative flex flex-col gap-1 ${editor && !head && open ? 'pt-4' : 'pt-px'} ${open ? 'pb-4' : ''} before:absolute before:inset-x-0 before:top-0 before:h-px ${className}`}
      data-rail-section={label ?? ''}
      data-collapsed={(folds && collapsed) || undefined}
    >
      {head && (
        <header className={`group/head relative flex h-10 items-center pr-2 pl-4 ${folds ? 'cursor-default' : ''}`} data-rail-head onClick={folds ? toggle : undefined}>
          {folds && (
            <button type="button" aria-label={label} aria-expanded={open} onClick={(e) => { e.stopPropagation(); toggle() }}
              className="absolute top-1/2 left-0.5 flex size-3 -translate-y-1/2 items-center justify-center text-(--kol-oq-48) opacity-0 outline-none group-hover/head:opacity-100 focus-visible:opacity-100"
              data-section-chevron>
              <span className={`flex ${open ? '' : '-rotate-90'}`}><IconLoader name="chevron-down" size={6} /></span>
            </button>
          )}
          <h3 className="kol-section-title--rail min-w-0 flex-1 truncate">{label}</h3>
          {end && <span className="flex shrink-0 items-center gap-1" onClick={folds ? (e) => e.stopPropagation() : undefined}>{end}</span>}
        </header>
      )}
      {open && <div className={`flex flex-col gap-2 ${editor ? 'pr-2 pl-4 in-data-rail:[--kol-field-pair-cols:minmax(0,1fr)_minmax(0,1fr)_var(--kol-spacing-6)]' : 'px-4 in-data-rail:[--kol-field-pair-cols:minmax(0,1fr)_minmax(0,1fr)_var(--kol-spacing-4)_var(--kol-spacing-4)]'}`}>{rows}</div>}
    </section>
  )
}

function ControlSectionInspector({ label, end, actions = end, children, divided = false, pane = false, className = '' }) {
  if (pane) {
    return (
      <section className={`kol-inspector-pane ${className}`.trim()}>
        {(label || actions) && (
          <header className="kol-inspector-pane-head">
            {label && <h3 className="kol-inspector-pane-title">{label}</h3>}
            {actions}
          </header>
        )}
        <div className="kol-inspector-pane-body">{children}</div>
      </section>
    )
  }
  return (
    <div className={`flex flex-col gap-2${divided ? ' kol-section--divided' : ''} ${className}`}>
      {(label || actions) && (
        <div className="flex items-center gap-2 min-h-6">
          {label && <p className="kol-helper-10 tracking-widest text-meta flex-1">{label}</p>}
          {actions}
        </div>
      )}
      {children}
    </div>
  )
}

export function LabeledControlSection({ variant, ...props }) {
  if (variant === 'inspector') return <ControlSectionInspector {...props} />
  if (variant === 'rail' || variant === 'editor') return <ControlSectionRail editor={variant === 'editor'} {...props} />
  return <ControlSectionBody variant={variant} {...props} />
}
function ControlSectionBody({ label, end, variant, divided = false, gap, rowGap, collapsible = false, open, defaultOpen = true, onToggle, as: Tag = 'div', children, className = '', ...rest }) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen)
  if (variant === 'settings') {
    const items = Children.toArray(children)
    const hasLabel = label != null && label !== false && label !== ''
    return (
      <Tag data-labeled-control-section="" className={`flex flex-col ${SETTINGS_GAP[gap] ?? 'gap-[15px]'} ${divided ? 'pb-[22px] mb-[18px] border-b border-ui-line last:border-b-0 last:mb-0' : ''} ${className}`.replace(/\s+/g, ' ').trim()} {...rest}>
        {(hasLabel || end) && (
          <div className="flex items-baseline justify-between gap-4 pr-3" data-rail-head>
            {hasLabel && (typeof label === 'string' ? <h3 className="text-[12px] leading-[15px] font-semibold text-scream font-(family-name:--kol-font-family-sans)">{label}</h3> : label)}
            {end && (typeof end === 'string' ? <span className="text-[10px] leading-[12px] text-oq-64 font-(family-name:--kol-font-family-sans)">{end}</span> : end)}
          </div>
        )}
        {items.length > 0 && <div className={`flex flex-col ${SETTINGS_GAP[rowGap] ?? ''}`.trim()}>{items}</div>}
      </Tag>
    )
  }
  rowGap ??= 2
  const isOpen = !collapsible || (open ?? ownOpen)
  const toggle = () => { const next = !isOpen; if (open === undefined) setOwnOpen(next); onToggle?.(next) }
  const head = label && (typeof label === 'string' ? <p className="kol-settings-heading">{label}</p> : label)
  return (
    <div data-labeled-control-section="" data-open={collapsible ? String(isOpen) : undefined} className={`flex flex-col gap-3 ${divided ? 'kol-section--divided' : ''} ${className}`.replace(/\s+/g, ' ').trim()} {...rest}>
      {collapsible ? (
        <button type="button" aria-expanded={isOpen} onClick={toggle} className="flex w-full cursor-pointer items-center gap-2 text-left">
          <span className="flex min-w-0 flex-1 items-center">{head}</span>
          {end}
          <IconLoader name={isOpen ? 'chevron-down' : 'chevron-right'} size={12} className="shrink-0 text-oq-64" />
        </button>
      ) : end ? (
        <div className="flex items-center justify-between gap-2">{head}{end}</div>
      ) : head}
      {isOpen && <div className={`flex flex-col ${rowGap === 1 ? 'gap-1' : 'gap-2'}`}>{children}</div>}
    </div>
  )
}

/** SettingsChoice — A one-of-many setting. the row's one-of-N control: the DS Dropdown, sm · primary
 *  (SettingsPanelEyebrowAndDropdowns — user: "put the toggles inside a dropdown,
 *  because it's super messy like it is"). Options are values or `{ value, label }`;
 *  width is the call site's (`className="w-40"`).
 *
 *  `tone` · `size` · `variant` pass through (kol-fxr 2026-08-28): they were
 *  hardcoded, so a settings page ruled sunken could not be told — and kol-fxr
 *  rebuilt this same Dropdown in a local `ChoiceRow`, which is the exact
 *  duplication this component exists to prevent. A component that wraps another
 *  has to forward the wrapped one's seams or it becomes a wall. */
export function SettingsChoice({ options = [], value, onChange, ariaLabel, tone = 'default', size = 'sm', variant, className = '' }) {
  const opts = options.map((o) => (o != null && typeof o === 'object' ? o : { value: o, label: String(o) }))
  return <Dropdown size={size} variant={variant} tone={tone} value={value} onChange={onChange} options={opts} className={`w-full ${className}`.trim()} ariaLabel={ariaLabel} />
}

export const CHIP_CLS = 'kol-control kol-control-sm kol-mono-12'
export const chipCls = (on) => `${CHIP_CLS} ${on ? 'kol-control--filled' : 'text-meta hover:text-emphasis'}`

/**
 * SettingsMulti — A many-of-many setting in one dropdown. a many-of-N control as ONE Dropdown (SettingsPanelApproved,
 * 2026-08-27 — the kinds row): the trigger reads `N of M <noun>`, every entry
 * toggles with the list held open, the check icon marks the ones that are on (Dropdown `multiple`). No grouping.
 * @param {Array}  options   [{ value, label }]
 * @param {Array|Set} selected
 * @param {Function} onToggle (value) => void
 * @param {string} noun      the trigger's noun (default 'kinds')
 * @param {string} variant   passed to the Dropdown like `SettingsChoice`'s — unset inherits the page's
 *                           tone. It was hard-coded `primary` until 2026-09-29, so on a sunken settings
 *                           page it was the one lighter dropdown in the section.
 */
export function SettingsMulti({ options = [], selected = [], onToggle, noun = 'kinds', tone = 'default', size = 'sm', variant, className = '' }) {
  const on = selected instanceof Set ? selected : new Set(selected)
  const opts = options.map((o) => ({ value: o.value, label: o.label ?? String(o.value) }))
  return <Dropdown multiple label={`${on.size} of ${options.length} ${noun}`} size={size} variant={variant} tone={tone} value={on} options={opts} onChange={(v) => onToggle?.(v)} className={`w-full ${className}`.trim()} />
}

/**
 * SettingsChipRow — A row of toggle chips. a wrap of toggle chips with optional counts (an
 * allow-list: every chip sets a default, never a gate). `allChip` puts an
 * "all" chip first — the same control chip, filled when every option is on
 * (SettingsPanelEyebrowAndDropdowns — user: "Show all in ghost mode? makes no
 * sense"); `onAll(nextAllOn)` fires when it is clicked.
 * @param {Array}  options   [{ value, label, count? }]
 * @param {Array|Set} selected  the values that are on
 * @param {Function} onToggle  (value) => void
 * @param {boolean|string} allChip  render the "all" chip (a string = its label)
 * @param {Function} onAll     (nextAllOn: boolean) => void
 */
export function SettingsChipRow({ options = [], selected = [], onToggle, allChip = false, onAll }) {
  const on = selected instanceof Set ? selected : new Set(selected)
  const allOn = options.length > 0 && options.every((o) => on.has(o.value))
  return (
    <div className="flex flex-wrap gap-1">
      {allChip && (
        <button type="button" aria-pressed={allOn} onClick={() => onAll?.(!allOn)} className={chipCls(allOn)}>
          {typeof allChip === 'string' ? allChip : 'all'}
        </button>
      )}
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          aria-pressed={on.has(o.value)}
          onClick={() => onToggle?.(o.value)}
          className={chipCls(on.has(o.value))}
        >
          {o.label ?? String(o.value)}
          {o.count > 0 && <span className="text-meta"> {o.count}</span>}
        </button>
      ))}
    </div>
  )
}

/** SettingsFooter — Reset settings to their defaults. one `IconFrame refresh` (primary · sm) at the
 *  right = reset to defaults (SettingsPanelApproved, 2026-08-27). No status word,
 *  no text button. `customised` is accepted for compatibility and unused.
 *
 *  `children` ride the SAME row, before reset (BrowsePageRulingsAndSeams,
 *  kol-r2b2 2026-09-02): a consumer wanting one more control in that footer had
 *  no way in, so kol-r2b2 ran a `MutationObserver` on `document.body` watching
 *  for `[aria-label="Reset to defaults"]` and portalled a theme chip into its
 *  parent — a copy string in a `querySelector`, watching the whole document, to
 *  place one button. The slot is the seam that ends it.
 *
 *  `gap-2` on the row (user 2026-08-28): `flex justify-end` with no gap is right
 *  for one control and wrong for two — the chip and the reset icon touched. */
export function SettingsFooter({ onReset, resetLabel = 'Reset to defaults', resetDisabled = false, children }) {
  return (
    <div className="kol-ink-step flex justify-end items-center gap-2">
        {children}
        {(onReset || resetDisabled) && (
          <Tooltip label={resetDisabled ? 'Nothing to reset' : resetLabel}>
            <Button variant="nav" size="sm" iconOnly="refresh" onClick={resetDisabled ? undefined : onReset} aria-label={resetLabel} aria-disabled={resetDisabled || undefined} className={resetDisabled ? 'opacity-40 pointer-events-none' : ''} />
          </Tooltip>
        )}
      </div>
  )
}

/** SettingsDisclosure — A settings group that starts closed. the settings window's group that starts closed (`Dialog variant="settings"`, W7.2):
 *  `LabeledControlSection variant="settings"` whose label is the toggle — the 12 chevron, the title, its note right
 *  (plan-2026-11-12-float-rails-figma W13.1; it typed a 16px › until then). Lives here beside the section it draws. */
export function SettingsDisclosure({ label, note, open, onToggle, children }) {
  const head = (
    <button type="button" aria-expanded={!!open} onClick={() => onToggle?.(!open)}
      className="flex flex-1 items-center gap-[11px] h-[19px] text-left rounded focus-visible:outline-none focus-visible:shadow-[var(--kol-app-focus)]">
      <IconLoader name="chevron-right" size="var(--kol-app-chev-sm)" className={`shrink-0 text-oq-64 transition-transform ${open ? 'rotate-90' : ''}`} />
      <span className={`text-[11px] leading-[13px] text-scream font-(family-name:--kol-font-family-sans) font-medium`}>{label}</span>
      {note && <span className={`text-[10px] leading-[12px] text-oq-64 font-(family-name:--kol-font-family-sans) ml-auto`}>{note}</span>}
    </button>
  )
  return (
    <LabeledControlSection variant="settings" label={head} gap={4} rowGap="settings">
      {open ? children : null}
    </LabeledControlSection>
  )
}

/** @deprecated 2026-12-13 — `LabeledControlSection variant="inspector"` (plan-2026-12-13-component-families 5.1). */
export function InspectorSection(props) {
  return <LabeledControlSection variant="inspector" {...props} />
}
