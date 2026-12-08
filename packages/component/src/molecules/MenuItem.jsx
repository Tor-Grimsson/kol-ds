import { useLayoutEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Menu } from './Menu.jsx'
import Divider from '../atoms/Divider.jsx'
import { indicatorSize } from '../hooks/glyphLadders.js'

/**
 * MenuItem — top-level menu entry. Trigger button + popover panel.
 *
 *   <MenuItem label="File">
 *     <MenuRow onClick={…} kbd="⌘S">Save</MenuRow>
 *     <MenuRow onClick={…}>Export…</MenuRow>
 *   </MenuItem>
 *
 * Built on `Menu` (the one engine, 2026-10-31), which is `usePopover` (`@floating-ui/react`): portal-rendered panel
 * (escapes overflow), auto-flip + viewport shift, click-outside / Escape
 * dismiss, focus management. `align="end"` switches the placement to
 * `bottom-end` for right-aligned panels (Templates menu).
 *
 * For value-list selection (pick one of N with active state) use the
 * `Dropdown` molecule instead — MenuItem is for action menus / popovers
 * that hold arbitrary children.
 */
/* the ladder's tokens, so the touch step (D5, 2026-09-29) grows the trigger with its row */
const TRIGGER_H = { xs: 'var(--kol-ctl-xs)', sm: 'var(--kol-ctl-sm)', md: 'var(--kol-ctl-md)', lg: 'var(--kol-ctl-lg)' }
/* and its type: xs wears its rows' face, as `Button size="xs"` beside it does (MenuItemXsTriggerType,
 * kol-monitor 2026-10-15 — 12px helper type in a 22px box) */
const TRIGGER_BY_SIZE = { xs: 'kol-mono-8 px-2', sm: 'kol-helper-12 px-3', md: 'kol-helper-12 px-3', lg: 'kol-helper-12 px-3' }

export function MenuItem({
  label,
  children,
  align = 'start',
  panelClassName = '',
  panelStyle,
  buttonClassName = '',
  defaultOpen = false,
  /* THE CARET IS NOT ALWAYS RIGHT. The trigger draws `label ▾`, which is the
   * shape of a named menu — File, Sort. An ICON trigger (`···`, a gear) is
   * already complete and a caret beside it reads as a second glyph rather than
   * an affordance; neither reference draws one (ColumnBrowserMobileViews item
   * 15, kol-r2b2 2026-09-04). Default keeps every existing call-site. */
  caret = true,
  /* THE TRIGGER IS ON THE LADDER (apps review 2026-09-29). It was a fixed `h-8` — 32px whatever sat
   * beside it, so media's phone `···` stood 32 next to a 26 `sm` search field. `size` pins it to the
   * control heights (01-foundations/09-sizes: 22 · 24 · 32 · 40); `md` is the 32 it always was. */
  size = 'md',
  /* the panel's gap below the trigger. A trigger inside a taller bar passes a negative value so
   * the panel's top lands on the bar's own line (MenuItemOffset, kol-fxr 2026-10-13) */
  offset = 4,
}) {
  /* `Menu` is the engine (plan-2026-10-31-menu-engine W1.4): this is a menubar trigger on it, the panel is the menu panel */
  return (
    <Menu
      align={align}
      offset={offset}
      defaultOpen={defaultOpen}
      panelClassName={panelClassName}
      panelStyle={panelStyle}
      trigger={({ open, props }) => (
        <button
          {...props}
          type="button"
          className={`kol-menu-btn ${TRIGGER_BY_SIZE[size] ?? TRIGGER_BY_SIZE.md} inline-flex items-center gap-2 rounded text-body hover:text-emphasis transition-colors ${buttonClassName}`}
          style={{ height: TRIGGER_H[size] ?? TRIGGER_H.md }}
        >
          <span>{label}</span>
          {caret && (
            <IconLoader
              name="chevron-down"
              size={10}
              style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 200ms' }}
            />
          )}
        </button>
      )}
    >
      {children}
    </Menu>
  )
}

/**
 * MenuRow — One action row inside a menu panel. action row inside a menu panel (`Menu`, `MenuItem`). Was `MenuDropdownItem` (alias kept, 2026-10-31).
 *
 * `height` (default none — the `h-8` step) — an inline row height, for a panel
 * in a chrome whose own rows are shorter (DropdownGhostWidthAndListHeight,
 * kol-mirror 2026-08-28: its controls sit in 24px rows and the DS row was a
 * third taller). Inline because `h-8` is a utility and a rule cannot out-rank it.
 *
 * `hover` (default true) — `false` drops the ink brighten, for a panel ruled
 * to carry NO hover state at all (user 2026-08-28, on `Dropdown`: "delete any
 * hover state on dropdowns"). Scoped to the caller: a MenuItem's own menu keeps
 * its hover, because that ruling was about the select, not every panel.
 * Renders as a button so it picks up disabled, focus, and keyboard
 * activation. The parent MenuItem closes automatically on click via a
 * delegated handler that matches the `data-menu-item` attr.
 *
 * Slots:
 *   - prefix    — leading content of arbitrary width (e.g. palette swatch
 *                 strip). Use for visuals wider than a single icon.
 *   - iconLeft  — leading icon, in a column the theme sizes (`--kol-menu-icon-w`: 16, kolbox 24), rows align.
 *   - children  — main label, flex-1.
 *   - indicator — the row's state mark, ALWAYS a kol-icon (plan-2026-10-31-menu-engine W2, user: *"its mainly about
 *                 using real icons, not typed symbols"*): `dot` the current pick of a single choice (*"• replaces ✓ for
 *                 single picks, definitely"*), `check` a row that is on in a many-of-N, `chevron` a row that opens more.
 *   - kbd       — a key, drawn as `Kbd`. Nothing trails a row unless the caller passes one of these.
 *   - shortcut  — @deprecated: the free trailing node the typed ✓ › ⌘S came through. A string renders as `Kbd`.
 *   - tone      — `'danger'` (float-everything W4 row 50, 2026-11-04): the destructive row — the error ink, the same
 *                 lift as every row (`.kol-menu-row--danger`). Delete layer, Remove, Sign out.
 */
/* the row follows the trigger's step (DropdownXsList, kol-monitor 2026-09-01):
 * at xs the list kept sm rows — kol-helper-12 in a 32px pitch — inside a panel
 * fused to an 8px-type trigger, so the options truncated. One map, both ends. */
/* xs wears the TRIGGER's face (kol-mono-8), not the helper: the trigger's ghost
 * stack reserves the widest label in its own face, and a row set in a different
 * one measured 3px wider and clipped the selected row beside its check. */
/* the sm to lg row's height and side padding read `--kol-menu-item-h` and `-px`, unset what they were (h-8, px-2), so a
 * theme can give a composed row (ContextMenu's MenuRow) its menu's rows (kolbox: plan-2026-12-06-media-kolbox 2.2) */
const ROW_SM = 'kol-helper-12 px-[var(--kol-menu-item-px,calc(var(--spacing)*2))] h-[var(--kol-menu-item-h,calc(var(--spacing)*8))]'
const ROW_BY_SIZE = { xs: 'kol-mono-8 px-2 h-5', sm: ROW_SM, md: ROW_SM, lg: ROW_SM }
/* `rowClass` — the row's type, side padding and height, whole, in place of the size's own
 * (Dropdown passes it, 2026-10-02: its rows wear the trigger's face and sit on the trigger's
 * text edge; a menu's rows keep `ROW_BY_SIZE`). */
/* `flex`, not `inline-flex` (MenuDropdownItemBlockRow, kol-fxr 2026-10-13): as bare children of a
 * content-sized (`w-max`) panel, inline rows measured as ONE line — five starters ≈ 795px. A block
 * row still fills a fixed panel through `w-full` and lets a content-sized one hug its longest label. */
const INDICATOR = { dot: 'ascii-dot', check: 'check', chevron: 'chevron-right' }

/* ONE ROW, ITS LOOK THE THEME'S (plan-2026-11-29-one-set-fold W3): kolbox's row keys are MenuRow's too.
 *   check     true | false: a check mark, `menuitemcheckbox`. Where it sits is the theme's (`.kol-menu-check`): after the
 *             label in the default theme, the leading column in the kolbox theme. `lead` (the list's: a row in it has a
 *             check) keeps the column on every row, empty where the row is not checked.
 *   tag       a small mono chip after the shortcut (`.kol-menu-tag`)
 *   flyout    the row opens a child menu: no pick, `aria-haspopup`, `expanded` while it is open, the chevron last
 *   chosen    the chosen row (`data-chosen`): where the keys start, what a list laid over its field puts on the field
 *   rowRef · onPointerMove  for the list that holds it (MenuList's flyouts)
 * The lit row (the pointer's or the keys') is `data-active`, set by the Menu that holds it, never by React.
 * The gap between its parts is the theme's (`--kol-menu-row-gap`, unset 8; kolbox 4 after a leading icon outside the lg
 * menu, KolboxDefaultsFxrStillSets 2026-12-05). */
export function MenuRow({ href, onClick, onPointerEnter, onPointerLeave, onPointerMove, disabled, prefix, iconLeft, indicator, kbd, shortcut, hover = true, height, size = 'sm', rowClass, tone, accent, check, lead = false, tag, flyout = false, expanded, chosen, rowRef, children }) {
  /* `href` makes the row a real link — cmd/ctrl-click and middle-click open a new tab (DocumentHeader, 2026-10-31);
   * a plain click still runs `onClick` (the app's router), which may preventDefault */
  const Row = href && !disabled ? 'a' : 'button'
  const caps = kbd != null || typeof shortcut === 'string'
  return (
    <Row
      ref={rowRef}
      {...(Row === 'a' ? { href, onClick: (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; onClick?.(e) } } : { type: 'button', onClick })}
      /* a flyout row only opens its child: the menu closes on a click from `[data-menu-item]`, never on this one */
      data-menu-item={flyout ? undefined : ''}
      data-menu-row=""
      data-chosen={chosen || undefined}
      data-accent={accent === 'secondary' ? accent : undefined}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerMove={onPointerMove}
      disabled={Row === 'button' ? disabled : undefined}
      role={check === undefined ? 'menuitem' : 'menuitemcheckbox'}
      aria-checked={check === undefined ? undefined : !!check}
      aria-haspopup={flyout ? 'menu' : undefined}
      aria-expanded={flyout ? !!expanded : undefined}
      style={height != null ? { height } : undefined}
      className={`kol-menu-btn w-full ${rowClass ?? ROW_BY_SIZE[size] ?? ROW_BY_SIZE.sm} shrink-0 flex items-center gap-[var(--kol-menu-row-gap,calc(var(--spacing)*2))] text-body ${hover ? 'hover:text-emphasis' : ''} ${tone === 'danger' ? 'kol-menu-row--danger' : ''} disabled:opacity-[var(--kol-menu-row-disabled-opacity,0.4)] disabled:cursor-not-allowed text-left`.replace(/\s+/g, ' ')}
    >
      {prefix && <span className="shrink-0 inline-flex items-center">{prefix}</span>}
      {iconLeft && <span className="kol-menu-lead-icon shrink-0 inline-flex items-center justify-center">{iconLeft}</span>}
      {/* leading-normal: kol-helper-12 is line-height 1, and truncate's
        * overflow clip cuts mono descenders on a 1-em line box ("Show grid"
        * loses its g). The h-8 centered row absorbs the taller line box —
        * zero layout shift (MenuItemDescenderClip, 2026-08-12). */}
      <span className="flex-1 truncate leading-normal">{children}</span>
      {lead && <span className="kol-menu-check">{check ? <IconLoader name="check" size={size === 'xs' ? indicatorSize('xs') : 14} /> : null}</span>}
      {/* a single pick's mark is drawn twice, as MenuKbd's ⌘: the dot after the label and a check before it; the theme shows
        * one (the default the dot, kolbox the check, as Figma's lists) */}
      {indicator === 'dot' && <span aria-hidden="true" className="kol-menu-pick-check"><IconLoader name="check" size={14} /></span>}
      {(indicator || caps || (shortcut && typeof shortcut !== 'string')) && (
        <span className="shrink-0 inline-flex items-center gap-2 text-oq-88">
          {/* the dot is kol-icons `ascii-dot` drawn at twice the slot and pulled back into it: at the slot's own size its
            * 2.25/24 circle is a 2.6px speck; at 24 it is the rail's • (≈4.5px) and still takes the check's 14px column */}
          {indicator === 'dot'
            ? <span className="kol-menu-dot"><IconLoader name="ascii-dot" size={size === 'xs' ? 16 : 24} style={{ margin: size === 'xs' ? -4 : -5 }} /></span>
            : indicator && <IconLoader name={INDICATOR[indicator] ?? indicator} size={size === 'xs' ? indicatorSize('xs') : 14} />}
          {kbd != null && <MenuKbd keys={kbd} />}
          {typeof shortcut === 'string' ? <MenuKbd keys={shortcut} plain /> : shortcut}
        </span>
      )}
      {tag && <span className="kol-menu-tag shrink-0 px-1">{tag}</span>}
      {flyout && <IconLoader name="chevron-right" size={10} className="kol-menu-chevron text-emphasis shrink-0" />}
    </Row>
  )
}

/* a row's key cap: the Kbd's plate and type (`.kol-kbd .kol-kbd-md`), its box in `.kol-menu-kbd` so the theme can draw
 * it as plain text (kolbox: the muted ink, no plate, as Figma's menus). ⌘ is drawn, never typed — the Kbd's `command`
 * glyph (W2 row 27, 2026-11-04) — and kolbox writes it as text: both are here, the theme shows one. `plain`: no ⌘ glyph
 * (the old free `shortcut` string was a cap as written). */
function MenuKbd({ keys, plain = false }) {
  const s = keys
  const cmd = !plain && typeof s === 'string' && s.startsWith('⌘')
  return (
    <kbd aria-hidden="true" className="kol-kbd kol-kbd-md kol-menu-kbd">
      {cmd && <span className="kol-menu-kbd-glyph"><IconLoader name="command" size={12} className="kol-kbd-icon shrink-0" /></span>}
      {cmd && <span className="kol-menu-kbd-char">⌘</span>}
      {cmd ? s.slice(1) : s}
    </kbd>
  )
}

/* `className` — the rule's spacing, whole (MetricDashboardUpstream, kol-website 2026-10-31); `kol-menu-rule` is the
 * panel's edge-to-edge rule, its ink set by the panel (oq-16, float oq-08). */
/* MenuDivider — a rule between a menu's groups: the Divider atom on the oq ramp, oq-08 (plan-2026-11-07-menu-system
 * W1.2 — was a bare `border-t`). Was `MenuDropdownDivider` (alias kept, 2026-10-31). */
export function MenuDivider({ className = 'my-1' }) {
  return <Divider ink="oq" opacity="08" className={className} />
}

/**
 * MenuFlyout — a menu row that holds a submenu. Was `MenuDropdownNest` (alias kept, 2026-10-31).
 *
 * Default — ACCORDION: click the row to expand/collapse its children inline
 * (below the row, in the same panel); the trailing chevron rotates 90°.
 *
 * `flyout` — the submenu opens BESIDE the row, the way a desktop menu bar does
 * (MenuDropdownNestFlyout, kol-fxr 2026-10-13 — the editor's Affinity-style
 * bar: Tools › Generative › Loops › Field › preset). Hover opens, leaving the
 * row and its panel closes, a click toggles (touch), → opens and ← closes from
 * the keyboard. The panel is a DOM CHILD of the row, never a portal: MenuItem
 * closes on a click bubbling from `[data-menu-item]` and dismisses on an outside
 * press, so a portalled panel would read as "outside" and close the menu under
 * the pointer. One measure on open keeps it on screen — lifted to end above the
 * window's foot (never past its head), flipped to the row's left when it would
 * cross the right edge. Flyouts nest to any depth.
 *
 * `scroll` (flyout only) — caps the panel at 60vh and scrolls it, for long leaf
 * lists. A scrolling panel clips its own flyouts, so give it to a panel with no
 * flyouts inside.
 *
 * `rowClass` (flyout) — the nest row's type, padding, height and fill, whole, as `MenuDropdownItem rowClass`.
 * `panelClassName` / `panelStyle` (flyout) — the panel's surface and its place beside the row; a `marginLeft` gap
 * mirrors to `marginRight` when the panel flips (MetricDashboardUpstream, kol-website 2026-10-31).
 *
 * Either way, a leaf MenuDropdownItem inside still closes the whole menu via the
 * standard data-menu-item bubble; the nest row itself only toggles.
 */
export function MenuFlyout({ prefix, iconLeft, label, disabled, flyout = false, scroll = false, rowClass, panelClassName, panelStyle, children }) {
  if (flyout) return <MenuFlyoutNest prefix={prefix} iconLeft={iconLeft} label={label} disabled={disabled} scroll={scroll} rowClass={rowClass} panelClassName={panelClassName} panelStyle={panelStyle}>{children}</MenuFlyoutNest>
  return <MenuAccordionNest prefix={prefix} iconLeft={iconLeft} label={label} disabled={disabled}>{children}</MenuAccordionNest>
}

const NEST_ROW = 'kol-menu-btn w-full kol-helper-12 px-3 h-8 shrink-0 flex items-center gap-2 text-left disabled:opacity-40 disabled:cursor-not-allowed'

function NestRowBody({ prefix, iconLeft, label }) {
  return (
    <>
      {prefix && <span className="shrink-0 inline-flex items-center">{prefix}</span>}
      {iconLeft && <span className="shrink-0 w-4 inline-flex items-center justify-center">{iconLeft}</span>}
      {/* leading-normal — same descender fix as MenuDropdownItem above. */}
      <span className="flex-1 truncate leading-normal">{label}</span>
    </>
  )
}

function MenuAccordionNest({ prefix, iconLeft, label, disabled, children }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        disabled={disabled}
        className={`${NEST_ROW} text-body hover:text-emphasis`}
      >
        <NestRowBody prefix={prefix} iconLeft={iconLeft} label={label} />
        <IconLoader
          name="chevron-down"
          size={10}
          className="text-emphasis shrink-0"
          style={{ transform: open ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 200ms' }}
        />
      </button>
      {open && (
        <div className="ml-3 border-l border-ui-line">
          {children}
        </div>
      )}
    </>
  )
}

function MenuFlyoutNest({ prefix, iconLeft, label, disabled, scroll, rowClass, panelClassName, panelStyle, children }) {
  const [open, setOpen] = useState(false)
  const [fit, setFit] = useState({ dy: 0, flip: false })
  const row = useRef(null)
  const panel = useRef(null)

  useLayoutEffect(() => {
    if (!open) { setFit({ dy: 0, flip: false }); return }
    const r = panel.current?.getBoundingClientRect()
    /* lift it to end above the window's foot, never past its head — a panel taller than the
     * window keeps its top rows (`scroll` is the answer for a long one) */
    if (r) setFit({ dy: Math.max(8 - r.top, Math.min(0, window.innerHeight - 8 - r.bottom)), flip: r.right > window.innerWidth - 8 })
  }, [open])

  return (
    <div
      className="relative"
      onPointerEnter={() => !disabled && setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' && open) { e.stopPropagation(); setOpen(false); row.current?.focus() }
      }}
    >
      <button
        ref={row}
        type="button"
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault()
            setOpen(true)
            requestAnimationFrame(() => panel.current?.querySelector('button:not(:disabled)')?.focus())
          }
        }}
        className={rowClass ? `kol-menu-btn w-full shrink-0 flex items-center gap-2 text-left disabled:opacity-40 disabled:cursor-not-allowed ${rowClass}` : `${NEST_ROW} ${open ? 'text-emphasis' : 'text-body hover:text-emphasis'}`}
      >
        <NestRowBody prefix={prefix} iconLeft={iconLeft} label={label} />
        <IconLoader name="chevron-right" size={10} className="text-emphasis shrink-0" />
      </button>
      {open && (
        /* top -5 = the panel's 1px border + 4px pad, so its first row sits on the trigger row */
        <div
          ref={panel}
          role="menu"
          className={`absolute ${fit.flip ? 'right-full' : 'left-full'} flex flex-col gap-[var(--kol-spacing-0-5)] w-max min-w-[180px] max-w-[320px] z-10 ${panelClassName ?? 'py-1 bg-surface-secondary rounded border border-ui-line shadow-lg'} ${scroll ? 'max-h-[60vh] overflow-y-auto' : ''}`}
          style={{ top: -5 + fit.dy, ...(fit.flip && panelStyle?.marginLeft != null ? { ...panelStyle, marginLeft: undefined, marginRight: panelStyle.marginLeft } : panelStyle) }}
        >
          {children}
        </div>
      )}
    </div>
  )
}

/** @deprecated 2026-10-31 → MenuRow (the Menu* family, metric Round 4) */
export const MenuDropdownItem = MenuRow
/** @deprecated 2026-10-31 → MenuDivider */
export const MenuDropdownDivider = MenuDivider
/** @deprecated 2026-10-31 → MenuFlyout */
export const MenuDropdownNest = MenuFlyout
