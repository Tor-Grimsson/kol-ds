import { useLayoutEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Menu } from './Menu.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'
import { indicatorSize } from '../hooks/glyphLadders.js'

/**
 * MenuItem: A button that opens a menu. A button with a chevron that opens a menu of any rows.
 *
 * @param {ReactNode} label the button's text
 * @param {ReactNode} children the rows: MenuRow, Divider, MenuFlyout
 * @param {'start'|'end'} [align=start] which edge the list keeps with the button
 * @param {boolean} [caret=true] the chevron after the text
 * @param {'xs'|'sm'|'md'|'lg'} [size=xs] the button's height
 * @param {number} [offset=4] the gap to the button
 * @param {boolean} [defaultOpen=false] opens on mount
 * @param {string} [buttonClassName] on the button
 * @param {string} [panelClassName] on the list
 * @param {Object} [panelStyle] on the list
 */
const TRIGGER_H = { xs: 'var(--kol-ctl-xs)', sm: 'var(--kol-ctl-sm)', md: 'var(--kol-ctl-md)', lg: 'var(--kol-ctl-lg)' }
const TRIGGER_BY_SIZE = { xs: 'kol-control-xs px-3', sm: 'kol-control-sm px-3', md: 'kol-control-md px-3', lg: 'kol-control-lg px-3' }

export function MenuItem({
  label,
  children,
  align = 'start',
  panelClassName = '',
  panelStyle,
  buttonClassName = '',
  defaultOpen = false,
  caret = true,
  size = 'xs',
  offset = 4,
}) {
  return (
    <Menu
      align={align}
      offset={offset}
      defaultOpen={defaultOpen}
      panelClassName={panelClassName}
      panelStyle={panelStyle}
      trigger={({ open, props }) => (
        <ButtonBase
          {...props}
          className={`kol-menu-btn ${TRIGGER_BY_SIZE[size] ?? TRIGGER_BY_SIZE.md} inline-flex items-center gap-2 rounded text-body [--kol-press-hover-fg:var(--kol-fg-emphasis)] transition-colors ${buttonClassName}`}
          style={{ height: TRIGGER_H[size] ?? TRIGGER_H.md }}
        >
          <span>{label}</span>
          {caret && (
            <IconLoader
              name="chevron-down"
              size={10}
              className={`kol-motion-turn ${open ? 'rotate-180' : ''}`}
            />
          )}
        </ButtonBase>
      )}
    >
      {children}
    </Menu>
  )
}

/**
 * MenuRow: One row in a menu.
 *
 * @param {Function} [onClick] on a press; the menu closes after it
 * @param {string} [href] makes the row a link
 * @param {ReactNode} [iconLeft] an icon before the text
 * @param {ReactNode} [prefix] anything wider than an icon before the text, such as a strip of swatches
 * @param {'checkbox'|'radio'} [kind] a row that ticks on its own, or one pick of a group; `check` is then true, false or 'mixed'
 * @param {boolean} [stay] true keeps the menu open on a pick, false closes it whatever the menu says
 * @param {'dot'|'check'|'chevron'} [indicator] the picked one of several, a row that is on, or a row that opens more
 * @param {ReactNode} [mark] a small mark right after the text, such as a Badge
 * @param {'end'|'start'|'checkbox'} [tickVariant=end] where a ticked row draws its tick: at the end, before the text, or as a checkbox at the end
 * @param {string} [kbd] a key, drawn as `Kbd`
 * @param {'danger'} [tone] a row that deletes or signs out
 * @param {boolean} [disabled] cannot be picked
 * @param {boolean} [hover=true] `false` keeps the text still under the pointer
 * @param {number|string} [height] the row's height, when the menu's rows are shorter
 */
const ROW_SM = 'kol-control-xs px-[var(--kol-menu-item-px,calc(var(--spacing)*2))] h-[var(--kol-menu-item-h,calc(var(--spacing)*8))]'
const ROW_BY_SIZE = { xs: ROW_SM, sm: ROW_SM, md: ROW_SM, lg: ROW_SM }
const INDICATOR = { dot: 'ascii-dot', check: 'check', chevron: 'chevron-right' }

export function MenuRow({ kind, stay, href, onClick, onPointerDown, onPointerEnter, onPointerLeave, onPointerMove, disabled, prefix, iconLeft, indicator, kbd, shortcut, hover = true, height, size = 'xs', rowClass, tone, check, lead = false, tickVariant = 'end', mark, tag, flyout = false, expanded, chosen, rowRef, children }) {
  const caps = kbd != null || typeof shortcut === 'string'
  return (
    <ButtonBase
      ref={rowRef}
      href={href || undefined}
      hover={hover && tone !== 'danger'}
      onClick={href && !disabled ? (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; onClick?.(e) } : onClick}
      data-menu-item={flyout ? undefined : ''}
      data-menu-row=""
      data-chosen={chosen || undefined}
      onPointerDown={onPointerDown}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerMove={onPointerMove}
      disabled={disabled}
      role={kind === 'radio' ? 'menuitemradio' : check === undefined ? 'menuitem' : 'menuitemcheckbox'}
      aria-checked={check === undefined ? undefined : check === 'mixed' ? 'mixed' : !!check}
      data-stay={stay === true ? '' : undefined}
      data-close={stay === false ? '' : undefined}
      aria-haspopup={flyout ? 'menu' : undefined}
      aria-expanded={flyout ? !!expanded : undefined}
      style={height != null ? { height } : undefined}
      className={`kol-menu-btn w-full ${rowClass ?? ROW_BY_SIZE[size] ?? ROW_BY_SIZE.xs} shrink-0 flex items-center gap-[var(--kol-menu-row-gap,calc(var(--spacing)*2))] text-body [--kol-press-hover-fg:var(--kol-fg-emphasis)] ${tone === 'danger' ? 'kol-menu-row--danger' : ''} [--kol-press-disabled-opacity:var(--kol-menu-row-disabled-opacity,0.4)] text-left`.replace(/\s+/g, ' ')}
    >
      {prefix && <span className="shrink-0 inline-flex items-center">{prefix}</span>}
      {iconLeft && <span className="kol-menu-lead-icon shrink-0 inline-flex items-center justify-center">{iconLeft}</span>}
      {mark != null
        ? <span className="flex min-w-0 flex-1 items-center gap-1.5"><span className="truncate leading-normal">{children}</span><span className="inline-flex shrink-0 items-center">{mark}</span></span>
        : <span className="flex-1 truncate leading-normal">{children}</span>}
      {tickVariant === 'checkbox' && check !== undefined && <MenuCheckbox check={check} />}
      {lead && tickVariant !== 'checkbox' && <span className={`kol-menu-check${tickVariant === 'start' ? ' kol-menu-check--start' : ''}`}>{check === 'mixed' ? <IconLoader name="minus" size={14} /> : check ? <IconLoader name="check" size={14} /> : null}</span>}
      {indicator === 'dot' && <span aria-hidden="true" className="kol-menu-pick-check"><IconLoader name="check" size={14} /></span>}
      {(indicator || caps || (shortcut && typeof shortcut !== 'string')) && (
        <span className="shrink-0 inline-flex items-center gap-2 text-oq-88">
          {indicator === 'dot'
            ? <span className="kol-menu-dot"><IconLoader name="ascii-dot" size={24} style={{ margin: -5 }} /></span>
            : indicator && <IconLoader name={INDICATOR[indicator] ?? indicator} size={14} />}
          {kbd != null && <MenuKbd keys={kbd} />}
          {typeof shortcut === 'string' ? <MenuKbd keys={shortcut} plain /> : shortcut}
        </span>
      )}
      {tag && <span className="kol-menu-tag shrink-0 px-1">{tag}</span>}
      {flyout && <IconLoader name="chevron-right" size={10} className="kol-menu-chevron text-emphasis shrink-0" />}
    </ButtonBase>
  )
}

function MenuCheckbox({ check }) {
  return (
    <span aria-hidden="true" className={`toggle-checkbox toggle-checkbox--bare kol-menu-checkbox order-1 shrink-0${check ? ' is-active' : ''}`}>
      <span className="toggle-checkbox-indicator">
        <svg viewBox="0 0 12 9" width="12" height="9">
          <polyline points={check === 'mixed' ? '2 4.5 10 4.5' : '1 5 4 8 11 1'} fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
        </svg>
      </span>
    </span>
  )
}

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

/**
 * MenuFlyout: a menu row that holds a submenu. Was `MenuDropdownNest` (alias kept, 2026-10-31).
 *
 * Default: ACCORDION: click the row to expand/collapse its children inline
 * (below the row, in the same panel); the trailing chevron rotates 90°.
 *
 * `flyout`: the submenu opens BESIDE the row, the way a desktop menu bar does
 * (MenuDropdownNestFlyout, kol-fxr 2026-10-13: the editor's Affinity-style
 * bar: Tools › Generative › Loops › Field › preset). Hover opens, leaving the
 * row and its panel closes, a click toggles (touch), → opens and ← closes from
 * the keyboard. The panel is a DOM CHILD of the row, never a portal: MenuItem
 * closes on a click bubbling from `[data-menu-item]` and dismisses on an outside
 * press, so a portalled panel would read as "outside" and close the menu under
 * the pointer. One measure on open keeps it on screen: lifted to end above the
 * window's foot (never past its head), flipped to the row's left when it would
 * cross the right edge. Flyouts nest to any depth.
 *
 * `scroll` (flyout only): caps the panel at 60vh and scrolls it, for long leaf
 * lists. A scrolling panel clips its own flyouts, so give it to a panel with no
 * flyouts inside.
 *
 * `rowClass` (flyout): the nest row's type, padding, height and fill, whole, as `MenuRow rowClass`.
 * `panelClassName` / `panelStyle` (flyout): the panel's surface and its place beside the row; a `marginLeft` gap
 * mirrors to `marginRight` when the panel flips (MetricDashboardUpstream, kol-website 2026-10-31).
 *
 * Either way, a leaf MenuRow inside still closes the whole menu via the
 * standard data-menu-item bubble; the nest row itself only toggles.
 */
export function MenuFlyout({ prefix, iconLeft, label, disabled, flyout = false, scroll = false, rowClass, panelClassName, panelStyle, children }) {
  if (flyout) return <MenuFlyoutNest prefix={prefix} iconLeft={iconLeft} label={label} disabled={disabled} scroll={scroll} rowClass={rowClass} panelClassName={panelClassName} panelStyle={panelStyle}>{children}</MenuFlyoutNest>
  return <MenuAccordionNest prefix={prefix} iconLeft={iconLeft} label={label} disabled={disabled}>{children}</MenuAccordionNest>
}

const NEST_ROW = 'kol-menu-btn w-full kol-helper-12 px-3 h-8 shrink-0 flex items-center gap-2 text-left [--kol-press-disabled-opacity:0.4]'

function NestRowBody({ prefix, iconLeft, label }) {
  return (
    <>
      {prefix && <span className="shrink-0 inline-flex items-center">{prefix}</span>}
      {iconLeft && <span className="shrink-0 w-4 inline-flex items-center justify-center">{iconLeft}</span>}
      <span className="flex-1 truncate leading-normal">{label}</span>
    </>
  )
}

function MenuAccordionNest({ prefix, iconLeft, label, disabled, children }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <ButtonBase
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        disabled={disabled}
        className={`${NEST_ROW} text-body [--kol-press-hover-fg:var(--kol-fg-emphasis)]`}
      >
        <NestRowBody prefix={prefix} iconLeft={iconLeft} label={label} />
        <IconLoader
          name="chevron-down"
          size={10}
          className={`kol-motion-turn text-emphasis shrink-0 ${open ? '' : '-rotate-90'}`}
        />
      </ButtonBase>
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
  const pressedBy = useRef(null)
  const [fit, setFit] = useState({ dy: 0, flip: false })
  const row = useRef(null)
  const panel = useRef(null)

  useLayoutEffect(() => {
    if (!open) { setFit({ dy: 0, flip: false }); return }
    const r = panel.current?.getBoundingClientRect()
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
      <ButtonBase
        ref={row}
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={disabled}
        onPointerDown={(e) => { pressedBy.current = e.pointerType }}
        onClick={() => { const mouse = pressedBy.current === 'mouse'; pressedBy.current = null; setOpen((v) => mouse || !v) }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault()
            setOpen(true)
            requestAnimationFrame(() => panel.current?.querySelector('button:not(:disabled)')?.focus())
          }
        }}
        className={rowClass ? `kol-menu-btn w-full shrink-0 flex items-center gap-2 text-left [--kol-press-disabled-opacity:0.4] ${rowClass}` : `${NEST_ROW} ${open ? 'text-emphasis' : 'text-body [--kol-press-hover-fg:var(--kol-fg-emphasis)]'}`}
      >
        <NestRowBody prefix={prefix} iconLeft={iconLeft} label={label} />
        <IconLoader name="chevron-right" size={10} className="text-emphasis shrink-0" />
      </ButtonBase>
      {open && (
        <div
          ref={panel}
          role="menu"
          className={`absolute ${fit.flip ? 'right-full' : 'left-full'} flex flex-col gap-[var(--kol-spacing-0-5)] w-max min-w-[180px] max-w-[320px] z-10 ${panelClassName ?? 'kol-menu-panel'} ${scroll ? 'max-h-[60vh] overflow-y-auto' : ''}`}
          style={{ top: -5 + fit.dy, ...(fit.flip && panelStyle?.marginLeft != null ? { ...panelStyle, marginLeft: undefined, marginRight: panelStyle.marginLeft } : panelStyle) }}
        >
          {children}
        </div>
      )}
    </div>
  )
}

