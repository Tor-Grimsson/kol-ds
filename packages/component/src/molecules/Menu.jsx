import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { MenuDivider } from './MenuItem.jsx'
import { MenuList, MenuLabel } from './MenuList.jsx'
import { PopoverPanel, usePopover, spend, OVERLAY } from '../utilities/Popover.jsx'
import { TONE_VARS } from '../utilities/tone.js'

/**
 * The Menu* family (metric Round 4, 2026-10-31) — one family, one prefix.
 *
 *   MenuTrigger  the chip: `Button variant="tab" size="sm"`, `pressed` while open; `iconOnly` is the ⋮
 *   MenuPanel    the faint raised panel (kol-theme `.kol-menu-panel`)
 *   MenuRow · MenuDivider · MenuLabel · MenuFlyout — the parts (MenuRow / MenuFlyout / MenuDivider live in MenuItem.jsx)
 *   MenuList     the rows from `items` — the one place rows are mapped (MenuList.jsx, 2026-11-07); Menu renders it in its panel
 *   Menu         the base: `trigger` (render prop `({ open, props })`) + `items` (rows as data)
 *   MenuFilter · MenuDatePicker · MenuMore — ready-made menus, data and callbacks only
 *
 *   <Menu align="end" minWidth={224} trigger={({ open, props }) => <MenuTrigger open={open} icon="filter-lines" {...props}>Filter</MenuTrigger>} items={[
 *     { heading: 'Graph interval' },                                   // a MenuLabel row
 *     { label: 'Days', current: true, checked: true, onClick },
 *     { divider: true },
 *     { label: 'Segment', icon: 'star', disabled: true, tooltip: 'No segments saved' },
 *     { label: 'Browser', icon: 'layout', items: [{ label: 'Browser', onClick }] },   // a flyout
 *     { label: 'Last 7 days', kbd: 'W', onClick },
 *     { label: 'Export stats', trailing: 'download', onClick },
 *   ]} />
 *
 *   row keys: `icon` (kol-icons name or node) · `trailing` (+ `trailingSize`) · `current` fills the row · `indicator`
 *   'dot' (single pick) | 'check' (many-of-N) | 'chevron' · `checked` = 'check' (before the `kbd` cap) · `kbd` · `disabled` + `tooltip` (why) · `items` (a flyout of the same rows)
 *   · `tone: 'danger'` the destructive row (the error ink).
 *   `search` ({ placeholder, empty }) puts a search field above the rows and filters them by label.
 *   `children` sit above the rows.
 *   `head` (a node, `MenuHead` for the avatar over a name) sits above the search and the rows and stays put while they scroll.
 *
 *   MenuTrigger `size` (default sm) is the Button's; `leading` a node before the label (an Avatar), in place of `icon`;
 *   `chevron` the small chevron after the label. The theme may set the leading trigger's geometry (`--kol-menu-trigger-lead-*`).
 */

/* the ⋮ — kol-icons `more-vertical` (user 2026-10-31: *"just make a vertical version"* — was `more` turned 90°) */
const MORE = <IconLoader name="more-vertical" size={16} />

export function MenuTrigger({ open = false, iconOnly, icon, iconComponent, leading, chevron = false, variant, size = 'sm', children, ...rest }) {
  if (iconOnly) {
    return <Button variant="tab" size={size} pressed={open} iconOnly={iconOnly === true ? 'more-vertical' : iconOnly} iconComponent={iconOnly === true ? MORE : iconComponent} {...rest} className={`kol-menu-trigger ${rest.className ?? ''}`.trim()} />
  }
  /* a labelled trigger has NO hover wash — its ground shows only while its menu is open (user 2026-10-31, on Plausible:
   * *"its not supposed to be solid, only bg on hover … no hover just click … only [...] has hover"*); the ⋮ keeps it */
  /* `leading` and `chevron` (kol-fxr's rail heads, 2026-12-03): the node and the label in their own row, so the theme
   * spaces them (`--kol-menu-trigger-lead-gap`), the chevron the Button's own (`--kol-btn-chevron`) */
  /* a long name is cut with an ellipsis and the chevron keeps its place (ButtonKolboxTriggerPillFocus, kol-fxr 2026-12-04) */
  const body = leading != null
    ? <span className="kol-menu-trigger-body inline-flex min-w-0 items-center">{leading}<span className="min-w-0 truncate">{children}</span></span>
    : chevron ? <span className="min-w-0 truncate">{children}</span> : children
  const cls = `kol-menu-trigger kol-menu-trigger--quiet${leading != null ? ' kol-menu-trigger--lead' : ''}${chevron ? ' kol-menu-trigger--chevron' : ''} ${rest.className ?? ''}`.trim()
  return <Button variant="tab" size={size} pressed={open} iconLeft={leading != null ? undefined : icon} iconRight={chevron ? 'chevron-down' : undefined} iconComponent={iconComponent} {...rest} className={cls}>{body}</Button>
}

/** MenuHead — A menu's head with avatar and label. a menu's head (Menu's `head`): the avatar centred, the label under it; static, not in the arrow keys. */
export const MenuHead = ({ avatar, label, className = '' }) => (
  <div className={`flex flex-col items-center gap-2 py-2 ${className}`.trim()}>
    {avatar}
    {label != null && <span className="kol-menu-head-label max-w-full truncate">{label}</span>}
  </div>
)

export const MenuPanel = ({ className = '', children, ...rest }) => (
  <div className={`kol-menu-panel flex flex-col gap-[var(--kol-spacing-0-5)] ${className}`.replace(/\s+/g, ' ').trim()} {...rest}>{children}</div>
)

export { MenuLabel }


/**
 * MenuScroll — The foot that scrolls a tall menu. the foot of a menu taller than the window (Menu family, W31.2 batch 4; Figma 288:8017): the full panel
 * width, 24 high, the 12 chevron-down centred in oq-64. While the pointer is on it the panel scrolls down, 4 px a frame,
 * until the end or the pointer leaves. It sits sticky on the menu's own fill so the rows pass under it. `Menu` draws it on
 * its own when its panel scrolls (the theme gives the panel a height cap: kolbox's, the window less 16); `panel` is the
 * scrolling panel's ref.
 */
export function MenuScroll({ panel }) {
  const run = useRef(0)
  const stop = () => cancelAnimationFrame(run.current)
  const go = () => {
    const p = panel.current
    if (!p) return
    p.scrollTop += 4
    run.current = requestAnimationFrame(go)
  }
  useEffect(() => stop, [])
  return (
    <div data-menu-more="" aria-hidden onPointerEnter={go} onPointerLeave={stop}
      className="kol-menu-scroll sticky flex h-6 shrink-0 items-center justify-center">
      <IconGlyph name="chevron-down" />
    </div>
  )
}

/* `groups` (kolbox's word, kept): `[[row, ...], { title, rows: [...] }]`, a rule between groups, a title a heading; a row
   `{ label, value, icon, check, shortcut, tag, submenu, disabled, highlighted, inset }` becomes a Menu row (`shortcut` the
   key cap, `submenu` a flyout of the same groups), and a pick hands `onSelect` the row as it was given */
const itemsOfGroups = (groups) => groups.flatMap((g, gi) => {
  const { title, rows = [] } = Array.isArray(g) ? { rows: g } : g
  return [
    ...(gi > 0 ? [{ divider: true, key: `d${gi}` }] : []),
    ...(title ? [{ heading: title, key: `h${gi}` }] : []),
    ...rows.map((r, ri) => ({ key: `${gi}.${ri}`, label: r.label, icon: r.icon, check: r.check, kbd: r.shortcut || undefined, tag: r.tag, disabled: r.disabled, highlighted: r.highlighted, inset: r.inset, items: r.submenu ? itemsOfGroups(r.submenu) : undefined, row: r })),
  ]
})
const anchorOf = (anchor) => (anchor && typeof anchor === 'object' && 'current' in anchor ? anchor.current : anchor)
const pointRect = (x, y) => ({ getBoundingClientRect: () => ({ x, y, left: x, right: x, top: y, bottom: y, width: 0, height: 0 }) })
const later = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)
/* a number the theme sets on the panel (`--kol-menu-flyout-*`), or the default */
const themeNum = (el, name, d) => { const v = parseFloat(getComputedStyle(el).getPropertyValue(name)); return Number.isFinite(v) ? v : d }
const PLACE = { 'bottom-start': 'bottom-start', 'bottom-end': 'bottom-end', 'left-start': 'left-start', 'right-start': 'right-start', over: 'bottom-start', flyout: 'right-start' }
const GAP = { 'left-start': 8, 'right-start': 8 }

/**
 * Menu — The list that floats over a trigger. THE menu (plan-2026-10-31-menu-engine W1; one menu since plan-2026-11-29-one-set-fold W3). Every list that floats
 * over a trigger or an anchor is this: the Menu* menus, Dropdown (a `fused` select, and its field's list), MultiSelect
 * (columns), MenuItem (a menubar entry), ContextMenu (a point), MenuBar, the kolbox menus. Its look is the theme's
 * (`--kol-menu-*`, kol-theme `.kol-menu-panel` and its rows): the default theme draws KOL's panel, `data-theme-variant=
 * "kolbox"` kolbox's (rows 24 touching, the lit row solid accent, the check in the leading column, plain shortcuts).
 *
 *   trigger   render prop `({ open, props })` — any trigger: MenuTrigger chip, a select, the ⋮, a menubar button
 *   anchor    instead of a trigger: an element, a ref, anything with getBoundingClientRect, or a point `{ x, y }` (a
 *             right-click). With neither, the panel hangs under the element it is rendered in (Folio's in-place list)
 *   placement anchored: bottom-start (unset), bottom-end, left-start, right-start, over (the list over its field, the
 *             `highlighted` row lying on it). With a trigger: `align` 'start' | 'end', the panel's edge flush with it
 *   items     rows as data (MenuList's keys); or `groups` (kolbox's: `[[row], { title, rows }]`, rows `{ label, value,
 *             icon, check, shortcut, tag, submenu, disabled, highlighted, inset }`); `onSelect(row)` on any pick
 *   fused     the panel continues the trigger: no gap, its width, top corners squared, never flips
 *   tone      nothing to pass: the trigger's resolved `--kol-tone-*` ride onto the portalled panel
 *   closeOnSelect  false keeps the panel open while rows toggle (a multiselect)
 *   open / defaultOpen / onOpenChange / onClose  controlled or not; `onClose` runs on every close
 *   offset    the gap (default 4; a fused panel -1, a point anchor 4, beside 8)
 *   search · minWidth · panelClassName (the panel's class) · panelStyle · aria-label · accent · children (above the rows;
 *             a function gets `{ close }`); head (above the search and the rows, outside their scroll: `MenuHead`)
 *   size      'lg': rows on the lg step, 40 high (Figma's Create menu, MenuKolboxAsFigma 2026-12-04); unset the theme's row
 *   variant   'kolbox' | 'folio' are accepted and do nothing: the theme draws the look (on the retirement ledger)
 *
 * The keys, every menu (kolbox's): the panel takes focus on open; the arrows move the lit row, Enter picks (or opens a
 * flyout), ArrowRight opens and ArrowLeft closes a flyout, a letter jumps to the next row that starts with it, Escape
 * closes the topmost menu only. No row is lit on open; the pointer lights the row it moves on. Closed from a trigger, the
 * focus goes back to it. A press outside closes, except one inside a menu or layer opened later (a child, a field's
 * list); a press on the canvas (`[data-canvas]`) that closes it is spent there.
 */
export function Menu({
  items, groups, onSelect, trigger, anchor, placement, align = 'start', minWidth, offset, defaultOpen = false,
  open: openProp, onOpenChange, onClose, stayOpen = false, closeOnSelect = true, fused = false, search, role = 'menu',
  panelClassName = '', panelStyle, rootClassName, className = '', accent, 'aria-label': ariaLabel, nested = false, head, size,
  children,
}) {
  const [own, setOwn] = useState(defaultOpen)
  const controlled = openProp !== undefined
  const open = controlled ? openProp : own
  const setOpen = (v) => { if (!controlled) setOwn(v); onOpenChange?.(v); if (!v) onClose?.() }
  const rows = useMemo(() => (groups ? itemsOfGroups(groups) : items), [groups, items])

  const a = anchorOf(anchor)
  const point = !trigger && a && typeof a === 'object' && !(a instanceof Element) && typeof a.getBoundingClientRect !== 'function' && a.x != null
  const where = trigger ? (align === 'end' ? 'bottom-end' : 'bottom-start') : placement ?? 'bottom-start'
  const panel = useRef(null)
  const popover = usePopover({
    open,
    onOpenChange: setOpen,
    clampHeight: true,
    shiftCross: where === 'flyout',
    placement: PLACE[where] ?? where,
    offset: where === 'over' ? (({ rects, elements }) => {
      /* the list over its field: the chosen row's middle on the field's middle, or the list's top on the field's top */
      const row = elements.floating.querySelector('[data-chosen]')
      if (!row) return -rects.reference.height
      const top = row.getBoundingClientRect().top - elements.floating.getBoundingClientRect().top
      return -rects.reference.height / 2 - (top + row.offsetHeight / 2)
    }) : where === 'flyout' ? (({ placement: side }) => {
      /* a child menu beside its parent's PANEL, `--kol-menu-flyout-gap` off its edge; its top on the row less
         `--kol-menu-flyout-dy` (`--kol-menu-flyout-on-row` 1), or level with the panel's top (0) */
      const p = a?.closest?.('[data-menu-panel]')
      if (!p) return 4
      const pr = p.getBoundingClientRect(), rr = a.getBoundingClientRect()
      const onRow = themeNum(p, '--kol-menu-flyout-on-row', 1)
      return {
        mainAxis: (side.startsWith('right') ? pr.right - rr.right : rr.left - pr.left) + themeNum(p, '--kol-menu-flyout-gap', 0),
        crossAxis: (onRow ? 0 : pr.top - rr.top) + themeNum(p, '--kol-menu-flyout-dy', -5),
      }
    }) : offset ?? (fused ? -1 : GAP[where] ?? 4),
    flip: !fused && where !== 'over',
    matchReferenceWidth: fused,
    click: !!trigger,
    role,
    /* Escape is ours (below); the press outside skips a menu or layer opened after this one, and spends a canvas press */
    dismiss: {
      escapeKey: false,
      outsidePress: stayOpen ? false : (e) => {
        const me = panel.current, t = e.target
        const hit = t?.closest?.(OVERLAY)
        if (me && hit && hit !== me && later(me, hit)) return false
        /* a press on the anchor is the caller's toggle, never outside: a trigger inside the canvas (the writer's toolbar)
           had its second press spent, so the list never closed (plan-2026-12-09-folio-review-2 5.1) */
        if (a instanceof Element && a.contains(t)) return false
        if (t?.closest?.('[data-canvas]')) spend(e)
        return true
      },
    },
  })

  /* the anchor: an element is the reference (a press on it is the caller's toggle, never outside); a point or a box is
     a virtual one; with neither, the element the Menu is rendered in */
  const { setReference, setPositionReference } = popover.refs
  const here = useRef(null)
  useLayoutEffect(() => {
    if (trigger || !open) return
    if (!a) { const host = here.current?.parentElement; if (host) setReference(host); return }
    if (a instanceof Element) setReference(a)
    else if (point) setPositionReference(pointRect(a.x, a.y))
    else setPositionReference(a)
  }, [open, trigger, a, point ? a.x : null, point ? a.y : null]) // eslint-disable-line react-hooks/exhaustive-deps

  /* THE PANEL IS PORTALLED, so a tone the trigger inherits never reaches it through the cascade — copy it on open */
  const rootRef = useRef(null)
  const [ambient, setAmbient] = useState(null)
  useLayoutEffect(() => {
    if (!open || !rootRef.current) return
    const cs = getComputedStyle(rootRef.current.firstElementChild ?? rootRef.current)
    const vars = {}
    for (const v of TONE_VARS) {
      const val = cs.getPropertyValue(v).trim(); if (val) vars[v] = val
    }
    setAmbient(vars)
  }, [open])

  /* closed from a trigger, the focus goes back to it when it was in the panel */
  const wasOpen = useRef(open)
  useLayoutEffect(() => {
    if (wasOpen.current && !open && trigger) {
      const f = document.activeElement
      if (!f || f === document.body) {
        /* no ring on it after a pointer press (kolbox, `data-pointer-focus`: kol-framework installPointerFocus) */
        const t = rootRef.current?.querySelector('button, [href], [tabindex]:not([tabindex="-1"])')
        t?.focus({ preventScroll: true })
      }
    }
    wasOpen.current = open
  }, [open, trigger])

  /* Escape closes the topmost menu or layer only */
  useEffect(() => {
    if (!open) return undefined
    const esc = (e) => {
      if (e.key !== 'Escape' || !panel.current) return
      const all = document.querySelectorAll(OVERLAY)
      if (all[all.length - 1] === panel.current) setOpen(false)
    }
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }) // eslint-disable-line react-hooks/exhaustive-deps

  /* the panel's scroll foot, when it scrolls */
  const [more, setMore] = useState(false)
  const measure = useCallback(() => { const p = panel.current; if (p) setMore(p.scrollHeight - p.scrollTop - p.clientHeight > 1) }, [])
  const mount = useCallback((node) => { panel.current = node; if (node) { node.focus({ preventScroll: true }); requestAnimationFrame(measure) } }, [measure])

  /* the lit row: the pointer's or the keys' (`data-active`, on the DOM, so composed rows light too) */
  const lit = useRef(null)
  const light = (el, keys) => {
    if (lit.current && lit.current !== el) lit.current.removeAttribute('data-active')
    lit.current = el
    if (el) { el.setAttribute('data-active', ''); if (keys) el.scrollIntoView({ block: 'nearest' }) }
    panel.current?.toggleAttribute('data-keys', !!keys)
  }
  const liveRows = () => [...(panel.current?.querySelectorAll('[data-menu-row]') ?? [])].filter((el) => !el.disabled && el.getAttribute('aria-disabled') !== 'true' && el.closest('[data-menu-panel]') === panel.current)
  const onPointerMove = (e) => {
    const row = e.target.closest?.('[data-menu-row]')
    if (row && row !== lit.current && liveRows().includes(row)) light(row, false)
  }
  const onKeyDown = (e) => {
    /* the page's own shortcuts never see a key meant for the menu; Escape goes on to the listener above */
    if (e.key === 'Escape') return
    e.stopPropagation()
    if (e.key === 'ArrowLeft' && nested) { e.preventDefault(); setOpen(false); return }
    const live = liveRows()
    if (!live.length) return
    const at = live.indexOf(lit.current)
    const chosen = live.find((el) => el.hasAttribute('data-chosen'))
    if (e.key === 'ArrowDown') { e.preventDefault(); light(at < 0 && chosen ? chosen : live[(at + 1) % live.length], true) }
    if (e.key === 'ArrowUp') { e.preventDefault(); light(live[at < 0 ? live.length - 1 : (at - 1 + live.length) % live.length], true) }
    const row = live[at]
    if (row && e.key === 'ArrowRight' && row.getAttribute('aria-haspopup')) { e.preventDefault(); if (row.getAttribute('aria-expanded') !== 'true') row.click() }
    /* preventDefault: else the Enter's keypress lands on the trigger that takes focus back, and opens it again */
    if (row && e.key === 'Enter' && e.target.tagName !== 'INPUT') { e.preventDefault(); if (row.getAttribute('aria-expanded') !== 'true') row.click() }
    /* a letter jumps to the next live row that starts with it */
    if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey && e.target.tagName !== 'INPUT') {
      const k = e.key.toLowerCase()
      const next = [...live.slice(at + 1), ...live.slice(0, at + 1)].find((el) => el.textContent.trim().toLowerCase().startsWith(k))
      if (next) light(next, true)
    }
  }

  const close = () => setOpen(false)
  /* the wrapper takes the ref (a Button need not forward one); the trigger takes the handlers and the aria —
   * `aria-pressed` cleared, an open menu is `aria-expanded`, its fill is the trigger's `pressed` */
  return (
    <>
      {trigger ? (
        <span data-accent={accent === 'secondary' ? accent : undefined} ref={(el) => { rootRef.current = el; popover.refs.setReference(el) }} className={rootClassName ?? `inline-flex align-middle ${className}`.trim()}>
          {trigger({ open, props: { ...popover.getReferenceProps(), 'aria-pressed': undefined } })}
        </span>
      ) : !a && <span ref={here} hidden />}
      {open && (
        <PopoverPanel popover={popover} panel={false} focus={false} panelRef={mount}
          className={`kol-menu-panel${fused ? ' kol-menu-panel--fused' : ' w-max'}${size === 'lg' ? ' kol-menu-panel--lg' : ''} outline-none ${panelClassName}`.replace(/\s+/g, ' ').trim()}
          style={{ ...ambient, ...(minWidth ? { minWidth } : null), ...panelStyle }}
          floatingProps={{
            tabIndex: -1, 'aria-label': ariaLabel, 'data-menu-panel': '', 'data-overlay': 'menu', 'data-kolbox-overlay': 'menu', 'data-kolbox-menu': '',
            'data-accent': accent === 'secondary' ? accent : undefined, onKeyDown, onPointerMove, onScroll: measure,
          }}>
          {/* a row's click closes the menu (it bubbles from `[data-menu-item]`, a child menu's too); a flyout row only opens */}
          <div data-accent={accent === 'secondary' ? accent : undefined} role="none" className="flex flex-col gap-[var(--kol-menu-gap,var(--kol-spacing-0-5))] min-h-0" onClick={(e) => { if (closeOnSelect && e.target.closest('[data-menu-item]')) close() }}>
            {head != null && <div data-menu-head="" className="kol-menu-head sticky z-[1] shrink-0">{head}</div>}
            <MenuList items={rows} search={search} onSelect={onSelect}>
              {typeof children === 'function' ? children({ close }) : children}
            </MenuList>
            {more && <MenuScroll panel={panel} />}
          </div>
        </PopoverPanel>
      )}
    </>
  )
}

/* ── the ready-made menus ── */

/**
 * MenuFilter — A menu of filter categories and their fields. category rows (`groups`: `{ key, label, icon, fields: [{ key, label }], more, disabled: 'why' }` or
 * `{ divider: true }`). A group with one field is a plain row that opens it; a `more` group with 2+ fields opens a flyout
 * of them; a `more` group with none is disabled with ›; a disabled group shows its reason. `onPick({ group, field? })`.
 * `active` (`[{ key, label, group, field? }]`) — metric Round 6 (user: *"dont put this tag there, it breaks the layout"*):
 * the active filters live INSIDE the menu, an "Active" section on top (a row's click is `onPick` to edit it, its × is
 * `onRemove(f)`, "Clear all" at 2+ is `onClear`), and the trigger holds its pressed ground while any is set. No count.
 */
export function MenuFilter({ groups = [], onPick, active = [], onRemove, onClear, label = 'Filter', icon = 'filter-lines', align = 'end', minWidth = 224, variant }) {
  const items = groups.map((g) => {
    if (g.divider) return g
    const one = g.fields?.length === 1 && !g.disabled
    return {
      key: g.key, label: g.label, icon: g.icon, disabled: !!g.disabled, tooltip: g.disabled || undefined,
      trailing: g.more && g.disabled ? 'chevron-right' : undefined, trailingSize: 12,
      items: g.more && !g.disabled && !one ? g.fields.map((f) => ({ key: f.key, label: f.label, onClick: () => onPick?.({ group: g.key, field: f.key }) })) : undefined,
      onClick: () => onPick?.({ group: g.key }),
    }
  })
  const rowCls = 'kol-menu-row kol-helper-12'
  return (
    <Menu align={align} minWidth={minWidth} offset={8} items={items}
      trigger={({ open, props }) => <MenuTrigger open={open || active.length > 0} icon={icon} variant={variant} {...props}>{label}</MenuTrigger>}>
      {active.length > 0 && (
        <>
          <MenuLabel>Active</MenuLabel>
          {active.map((f) => (
            <div key={f.key} className="flex items-center">
              <div className="flex-1 min-w-0">
                <MenuList items={[{ key: f.key, rowClass: rowCls, label: f.label, onClick: () => onPick?.({ group: f.group, field: f.field }) }]} />
              </div>
              <Button tone="ghost" size="xs" iconOnly="x" aria-label={`Remove filter: ${f.label}`} onClick={() => onRemove?.(f)} />
            </div>
          ))}
          {active.length > 1 && onClear && <MenuList items={[{ key: 'clear', rowClass: rowCls, label: 'Clear all', onClick: onClear }]} />}
          <MenuDivider className="kol-menu-rule" />
        </>
      )}
    </Menu>
  )
}

/**
 * MenuDatePicker — A menu for picking a date range. range `groups` (`[[{ key, label, kbd }]]`, a rule between groups), `value` the current key (filled,
 * ✓), `onChange(key)` (a custom-range key is the caller's to open its dialog). `compare` (`{ label, kbd, onClick }`)
 * adds the compare row under a rule. The trigger shows `label` beside the calendar glyph (`icon` / `iconComponent`).
 * metric Round 6 (user: *"relation ship between tab and dropdown is much better at reference"* — plausible.io): the
 * trigger holds a value, so it wears its chip at rest — the tab's pressed oq-08, the panel's own ground, one family —
 * and the panel opens right-aligned 8px under it (plausible.io measured: 8px, right edges flush).
 */
export function MenuDatePicker({ groups = [], value, onChange, label, icon = 'calendar', iconComponent, compare, align = 'end', minWidth = 224, variant }) {
  const items = [
    ...groups.flatMap((g, i) => [
      ...(i > 0 ? [{ divider: true }] : []),
      ...g.map((r) => ({ key: r.key, label: r.label, current: r.key === value, indicator: r.key === value ? 'dot' : undefined, kbd: r.kbd, onClick: () => onChange?.(r.key) })),
    ]),
    ...(compare ? [{ divider: true }, { key: 'compare', label: compare.label, kbd: compare.kbd, onClick: compare.onClick }] : []),
  ]
  return (
    <Menu align={align} minWidth={minWidth} offset={8} items={items}
      trigger={({ open, props }) => <MenuTrigger open={open} icon={icon} iconComponent={iconComponent} variant={variant} {...props}>{label}</MenuTrigger>} />
  )
}

/** MenuMore — The more chip and its menu rows. the ⋮ chip and its rows (`items`, as `Menu`'s); `label` names it for a screen reader. */
export function MenuMore({ label, items = [], align = 'end', minWidth = 224, defaultOpen, stayOpen, variant }) {
  return (
    <Menu align={align} minWidth={minWidth} offset={8} items={items} defaultOpen={defaultOpen} stayOpen={stayOpen}
      trigger={({ open, props }) => <MenuTrigger open={open} iconOnly aria-label={label} variant={variant} {...props} />} />
  )
}

/** @deprecated 2026-11-29 → Menu (plan-2026-11-29-one-set-fold W3): kolbox's menu is the one Menu, its look the theme's */
export const MenuKolbox = Menu
/** @deprecated 2026-11-29 → Menu (plan-2026-11-29-one-set-fold W3): Folio wears the kolbox theme */
export const MenuFolio = Menu
