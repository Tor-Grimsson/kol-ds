import { useLayoutEffect, useRef, useState } from 'react'
import useScrollFade from '../hooks/useScrollFade.js'
import Button from '../atoms/Button.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { RAIL_ROW } from '../hooks/railRow.js'
import { Tooltip } from '../utilities/Popover.jsx'
import { floatSurfaceClass } from '../utilities/tone.js'

/* taxonomy-ok: nests kol-icons's Icon */

export function TabsTrack({ tabs = [], value, onChange, size = 'sm', className = '', accent, choice = false, fill, ariaLabel }) {
  const md = size === 'md'
  const wide = fill ?? choice
  const share = wide || (md && !choice)
  const cell = share ? 'min-w-0 flex-1' : choice ? 'flex-1' : 'flex-none'
  return (
    <div data-accent={accent === 'secondary' ? accent : undefined} role={choice ? 'group' : 'tablist'} aria-label={ariaLabel} className={`kol-tabs-track kol-tabs-track--${md ? 'md' : 'sm kol-tabs--kolbox-sm'} ${wide ? 'flex w-full' : choice ? 'flex' : 'inline-flex'} items-center ${md ? 'h-8' : 'gap-px'} p-[var(--kol-tabs-track-inset)] ${className}`}>
      {tabs.map((t) => {
        const { value: v, label, disabled, ariaLabel: name, tooltip = typeof label === 'string' ? undefined : name } = typeof t === 'string' ? { value: t, label: t } : t
        const on = v === value
        const tab = (
          <button
            key={v}
            type="button"
            role={choice ? undefined : 'tab'}
            aria-selected={choice ? undefined : on}
            aria-pressed={choice ? on : undefined}
            aria-label={name}
            disabled={disabled}
            onClick={() => onChange?.(v)}
            className={`kol-tabs-tab${on ? ' is-active' : ''} flex h-full ${cell} items-center justify-center ${md ? 'px-2' : fill ? 'px-1' : 'px-3'} whitespace-nowrap outline-none focus-visible:outline-solid focus-visible:outline-1 disabled:opacity-40`}
          >
            {label}
          </button>
        )
        return tooltip ? <span key={v} className={`flex h-full ${cell} [&>span]:h-full [&>span]:flex-1 [&_button]:w-full`}>{<Tooltip label={tooltip}>{tab}</Tooltip>}</span> : tab
      })}
    </div>
  )
}

export const TABBAR_H = 56
export const TABBAR_PILL_H = 66
export const TABBAR_PILL_INSET = 16
export const TABBAR_PILL_TAB = 56
export const TABBAR_PILL_GAP = 4
export const TABBAR_PILL_LABEL_TAB = 84
export const TABBAR_PILL_SPLIT_GAP = 8
const pillBar = (n, labels) => (labels ? n * TABBAR_PILL_LABEL_TAB + 8 : n * TABBAR_PILL_TAB + Math.max(0, n - 1) * TABBAR_PILL_GAP + 10)
export const tabbarPillWidth = (count, { labels = false, split = false } = {}) => (split
  ? pillBar(count - 1, labels) + TABBAR_PILL_SPLIT_GAP + TABBAR_PILL_H
  : pillBar(count, labels))
export const tabbarPillSlot = (at, { count, labels = false, split = false } = {}) => {
  if (split && at === count - 1) return pillBar(count - 1, labels) + TABBAR_PILL_SPLIT_GAP + TABBAR_PILL_H / 2
  return labels ? 4 + at * TABBAR_PILL_LABEL_TAB + TABBAR_PILL_LABEL_TAB / 2 : 5 + at * (TABBAR_PILL_TAB + TABBAR_PILL_GAP) + TABBAR_PILL_TAB / 2
}
const COLLAPSE_MS = 300

/**
 * TabsRow — Text tabs with an underline. labeled underline tab strip: text tabs where the active tab gets
 * a 2px bottom underline and emphasis color; inactive tabs are muted and
 * brighten on hover. No outer chrome, the consumer wraps it. Controlled: the
 * parent owns `value`.
 *
 * Real tablist semantics: `role="tablist"`/`role="tab"` + `aria-selected`,
 * roving tabindex, ArrowLeft/ArrowRight move focus and activate (wrapping).
 * Labels render verbatim from `tabs` — no text-transform.
 *
 * @param {Array}    tabs       [{ id, label }] — tab items, authored at the call site
 * @param {string}   value      id of the active tab (controlled)
 * @param {Function} onChange   (id) => void — fires on tab click or arrow-key move
 *
 * ONE TAB COMPONENT, FOUR VARIANTS (TabsStackedLayout, kol-monitor 2026-10-17 — four components drew one control). The prop
 * is `variant`, the one word the DS uses for a look (control-chrome: "variant is the look"); `look` was an agent's coinage
 * on the merge and is read as a silent alias until no published consumer passes it (the user, 2026-10-30: *"USE VARIANT"*).
 * @param {'scroll'|'wrap'} [overflow='scroll']  A ROW WIDER THAN ITS COLUMN (TabsRowOverflow, kol-website 2026-10-29 — six
 *   underline tabs are 394px, so at 390 the page scrolled sideways and record wrapped the row in its own div): `scroll`
 *   keeps one line that scrolls sideways with no scrollbar, `.kol-scroll-fade--x` fading the clipped edge(s), and the
 *   active tab scrolled into view when it changes — arrow keys included; `wrap` breaks the tabs onto a second line.
 *   Every variant but `stacked`, which has its phone bar
 * @param {'underline'|'chip'|'text'|'stacked'|'track'} [variant='underline']  `track` (kolbox's tabs, W31.2 batch 3; a plain variant
 *   since plan-2026-11-29-one-set-fold W3 run 2): the tab track, see `TabsTrack` below; takes `tabs`, `value`, `onChange`, `size`
 *   (sm, md), `className`, `choice` (a pick-one, not tabs) and `fill`: the cells share the column's width, as `choice`
 *   does unless `fill={false}`.
 * @param {string} [look]  deprecated alias of `variant` (2026-10-30), its old spelling; `variant` wins when both are passed
 * @param {'mono'|'sans'|'mono-light'} [type='mono']  `underline` only: the tab's type — `mono-light` is `sans`'s row on JetBrains Mono at 300 (his word, 2026-10-30)
 * @param {boolean} [filled=false] - `chip` only: every chip shows at rest (Button `tab-filled`), so the row reads as choices
 *        underline — this row, as it always was; a tab's `icon` sits before its label. `type` picks its type: `mono`
 *                    (default, the mono-12 row) or `sans` (the neutral sans at 300, a 20px glyph in a 40px row — the
 *                    user's ref, Adobe's tab strip, 2026-10-29; named `type` by him, 2026-10-30)
 *        chip      — the active tab a filled chip, the rest quiet (was `TabChips`); `size` is the control step
 *        text      — flat helper-type tabs, the active one bright (was kol-shell's `TabStrip`); `size` is the
 *                    helper size (default 14), `tracked` adds 1px tracking
 *        stacked   — icon over label (was `MobileTabBar`); tabs take `icon`
 * @param {'inline'|'phone'} [placement='inline']  `phone` floats a stacked bar fixed to the bottom below `md`
 *        (MobileTabBar's placement — the consumer owes the list `--kol-tabbar-h` of bottom padding)
 * @param {'bar'|'pill'} [shape='bar']  the phone bar's shape: `bar` spans the bottom edge; `pill` floats a rounded,
 *        centred bar `TABBAR_PILL_INSET` off it, hugging its tabs, the active tab a filled pill (user 2026-10-23, iOS Files)
 * @param {boolean}  [collapsed=false]  THE COLLAPSE (user 2026-10-23: *"why not the entire rail? closing it gives it back"*): the
 *        phone bar collapses into one round × at its right end — the pill shrinks to a 56 circle where More was, the bar
 *        keeps its width and shows the × in More's slot — while a sheet is open; `onExpand` is the ×. It expands back
 * @param {Function} [onExpand]  the ×'s press
 * THE PILL'S OPTIONS (PhoneNavTopAndFold + TransportPill, kol-fxr 2026-10-27, frame E — one pill that the phone nav and
 * the transport both compose, so the two stay one size and one look):
 * @param {'bottom'|'top'} [edge='bottom']  the pill's edge; `top` sits TABBAR_PILL_INSET under the top safe-area inset
 * @param {boolean} [border=true]   the pill's 1px oq-08 hairline
 * @param {boolean} [dock=false]  THE DOCK (PhoneNavDock, kol-fxr 2026-10-28, frame B2 — user: *"I moved the Phone nav in desktop,
 *                                 that component shoudl probablyget its own variant"*): the pill on a DESK — shown from md up, hidden
 *                                 below (the phone has its own nav), placed at the content's bottom-left, 64 in from the rail's edge
 *                                 (`--kol-shell-rail-width`) and 64 up, not centred
 * @param {boolean} [shadow=false]  the KOL float shadow (`--kol-shadow-float`) — for a pill that floats over content (the transport,
 *                                 a nav over a clashing canvas). Every pill slot names itself on hover in the KOL `Tooltip`
 * @param {'fill'|'circle'} [active='fill']  the lit slot — since W16 (round 3, 2026-10-31) both are the whole 56 slot as a circle,
 *                                 oq-16; the prop stays so call sites keep working
 * THE FLOAT (W16, round 3 — 2026-10-31, accepted: *"accept the style, both glass styles"*). The pill is fxr's live nav: 66 tall, 56
 * buttons 4 apart, 5 in, 28 glyphs — the same on mouse and touch. Its name on hover is the float Tooltip.
 * @param {'solid'|'glass-dark'|'glass-light'} [surface='solid']  the pill's material (`floatSurfaceClass`); a glass has no
 *                                 hairline (its rim is the edge) and always its own shadow; `solid` keeps `border` and `shadow`
 * @param {boolean} [split=false]  the LAST tab (AppFloatNav's ···) stands apart as its own 66 circle, 8 off the bar (iOS 27's
 *                                 grouped toolbar); while `collapsed` the bar fades and the circle is the ×
 * @param {boolean} [labels=false]  the tab bar with labels: 66 tall, items 58 tall and 84 wide, 4 in, a 24 glyph over an 11 label
 * @param {boolean} [foldable=false]  a sideways swipe (> 40px) folds the pill into a 28×72 edge tab; a tap restores it
 * @param {boolean} [folded] · {Function} [onFoldChange]  the folded state, controlled (else the pill holds it)
 * @param {'left'|'right'|'swipe'} [foldSide='left']  the screen edge the tab sits on; `swipe` — the edge the swipe went toward
 *        (FloatFoldBothSidesGrey, kol-fxr 2026-11-03)
 * @param {'ground'|'handle'} [foldTone='ground']  the edge tab's look: `ground` is the pill's own; `handle` is the grey edge
 *        handle (iOS's), `--kol-oq-24` with an `--kol-oq-96` chevron, whatever the pill's `surface`
 * @param {ReactNode} [trailing]  inside the pill, after the tabs: the stacked
 *        phone pill's — AppFloatNav's transport puts its Timecode here. With `trailing` the phone pill anchors its LEFT
 *        edge where a centred pill without it would start, so every slot stays where it was; it grows to the right
 * @param {'horizontal'|'vertical'} [orientation='horizontal']  `vertical` (TabsRowVerticalWithNote, kol-fxr 2026-12-03): the
 *        tabs in a column, `aria-orientation="vertical"`, ArrowUp and ArrowDown move the lit tab and focus it (wrapping); a tab's
 *        `note` is a line under its label. One look whatever `variant`: the lit tab on the field with a 2 by 18 accent bar at
 *        its left edge, the rest the hover wash (kol-theme `.kol-tabs-vertical`)
 * @param {ElementType} [iconComponent]  icon renderer seam for the tabs' `icon` names, stacked and underline (default kol-icons
 *        `IconLoader`), as AppHub's: it gets `{ name, size, className }`
 * Tabs are `{ id, label }` or `{ value, label }` (either key), plus `icon` for stacked; a stacked tab's `selected`
 * lights it whatever `value` is — action slots (the transport) light more than one.
 */
export default function TabsRow({ tabs: raw = [], value, onChange, variant, look: lookLegacy, type, trailing, filled = false, placement = 'inline', shape = 'bar', collapsed = false, onExpand, edge, border, shadow, dock, active, foldable, folded, onFoldChange, foldSide, foldTone, surface, split, labels, size, tracked = false, overflow = 'scroll', orientation = 'horizontal', ariaLabel, className, style, accent, iconComponent, choice = false, fill }) {
  if (orientation === 'vertical') return <TabsVertical tabs={raw.map((t) => ({ ...t, id: t.id ?? t.value }))} value={value} onChange={onChange} ariaLabel={ariaLabel} className={className} />
  if (variant === 'track') return <TabsTrack tabs={raw} value={value} onChange={onChange} size={size} className={className} accent={accent} choice={choice} fill={fill} ariaLabel={ariaLabel} />
  const tabs = raw.map((t) => ({ ...t, id: t.id ?? t.value }))
  const look = variant ?? lookLegacy ?? 'underline'
  const wrap = overflow === 'wrap'
  if (look === 'chip') return <Overflow mode={overflow} value={value}><ChipTabs tabs={tabs} value={value} onChange={onChange} size={size ?? 'sm'} filled={filled} ariaLabel={ariaLabel} className={`${wrap ? 'flex-wrap ' : ''}${className ?? ''}`} /></Overflow>
  if (look === 'text') return <Overflow mode={overflow} value={value}><TextTabs tabs={tabs} value={value} onChange={onChange} size={size ?? 14} tracked={tracked} className={`${wrap ? 'flex-wrap gap-y-2 ' : ''}${className ?? 'gap-6'}`} style={style} /></Overflow>
  if (look === 'stacked') return <StackedTabs trailing={trailing} tabs={tabs} value={value} onChange={onChange} placement={placement} shape={shape} collapsed={collapsed} onExpand={onExpand} edge={edge} border={border} shadow={shadow} dock={dock} active={active} foldable={foldable} folded={folded} onFoldChange={onFoldChange} foldSide={foldSide} foldTone={foldTone} surface={surface} split={split} labels={labels} ariaLabel={ariaLabel} className={className ?? ''} iconComponent={iconComponent} />
  return <Overflow mode={overflow} value={value}><UnderlineTabs tabs={tabs} value={value} onChange={onChange} wrap={wrap} type={type ?? 'mono'} iconComponent={iconComponent} /></Overflow>
}

function Overflow({ mode, value, children }) {
  const ref = useRef(null)
  const scroll = mode !== 'wrap'
  useScrollFade(ref, scroll, 'x')
  useLayoutEffect(() => {
    const strip = ref.current
    const tab = strip?.querySelector('[data-active]')
    if (!scroll || !strip || !tab) return
    const s = strip.getBoundingClientRect()
    const t = tab.getBoundingClientRect()
    if (t.left < s.left) strip.scrollLeft += t.left - s.left
    else if (t.right > s.right) strip.scrollLeft += t.right - s.right
  }, [value, scroll])
  if (!scroll) return children
  return <div ref={ref} className="kol-tabs-scroll kol-scroll-fade--x">{children}</div>
}

function TabsVertical({ tabs, value, onChange, ariaLabel, className = '' }) {
  const refs = useRef([])
  const onKeyDown = (e, i) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const n = (i + step + tabs.length) % tabs.length
    onChange?.(tabs[n].id)
    refs.current[n]?.focus()
  }
  return (
    <div role="tablist" aria-orientation="vertical" aria-label={ariaLabel} className={`kol-tabs-vertical flex flex-col gap-1.5 ${className}`.trim()}>
      {tabs.map((t, i) => {
        const on = t.id === value
        return (
          <button key={t.id} ref={(el) => { refs.current[i] = el }} type="button" role="tab" aria-selected={on} tabIndex={on ? 0 : -1}
            data-active={on || undefined} onClick={() => onChange?.(t.id)} onKeyDown={(e) => onKeyDown(e, i)}
            className={`kol-tabs-vertical-tab${on ? ' is-active' : ''} relative flex flex-col items-start gap-1 rounded-[var(--kol-radius-4)] px-3 py-2 text-left outline-none focus-visible:outline-solid focus-visible:outline-1`}>
            {on && <span aria-hidden="true" className="kol-tabs-vertical-bar absolute top-1/2 left-0 h-[18px] w-0.5 -translate-y-1/2 rounded-full" />}
            <span className="kol-tabs-vertical-label">{t.label}</span>
            {t.note != null && <span className="kol-tabs-vertical-note">{t.note}</span>}
          </button>
        )
      })}
    </div>
  )
}

function ChipTabs({ tabs, value, onChange, size, filled, ariaLabel, className }) {
  return (
    <div className={`flex items-center ${filled ? 'gap-2' : 'gap-1'} ${className}`.trim()} role="tablist" aria-label={ariaLabel}>
      {tabs.map((t) => {
        const active = t.id === value
        return (
          <Button key={t.id} variant={filled ? 'tab-filled' : 'tab'} size={size} pressed={active} role="tab" aria-selected={active} aria-pressed={undefined} data-active={active || undefined} onClick={() => onChange?.(t.id)}>
            {t.label}
          </Button>
        )
      })}
    </div>
  )
}

function TextTabs({ tabs, value, onChange, size, tracked, className, style }) {
  return (
    <div className={`flex items-center ${className}`.trim()} style={style}>
      {tabs.map((opt) => (
        <span
          key={opt.id}
          data-active={value === opt.id || undefined}
          onClick={() => onChange?.(opt.id)}
          className={`kol-text-tab kol-helper-${size} cursor-pointer select-none`}
          style={tracked ? { letterSpacing: 1 } : undefined}
        >
          {opt.label}
        </span>
      ))}
    </div>
  )
}

const FOLD_SWIPE = 40

function StackedTabs({ trailing, tabs, value, onChange, placement, shape = 'bar', collapsed = false, onExpand, edge = 'bottom', border = true, shadow = false, dock = false, active: activeShape = 'fill', foldable = false, folded: foldedProp, onFoldChange, foldSide: foldSideProp = 'left', foldTone = 'ground', surface = 'solid', split: splitProp = false, labels = false, ariaLabel = 'Sections', className, iconComponent: Glyph = IconLoader }) {
  const [foldedOwn, setFoldedOwn] = useState(false)
  const swipe = useRef({ x: null, swiped: false })
  const [swipeSide, setSwipeSide] = useState('left')
  if (tabs.length === 0) return null
  const phone = placement === 'phone'
  const pill = phone && shape === 'pill'
  const isCollapsed = phone && collapsed
  const split = pill && splitProp && tabs.length > 1
  const W = tabbarPillWidth(tabs.length, { labels, split })
  const top = pill && edge === 'top'
  const isFolded = pill && foldable && (foldedProp ?? foldedOwn)
  const setFolded = (v) => { if (foldedProp === undefined) setFoldedOwn(v); onFoldChange?.(v) }
  const glass = surface === 'glass-dark' || surface === 'glass-light'
  const material = glass ? floatSurfaceClass(surface) : ''
  const solidLook = glass ? {} : { background: 'var(--kol-surface-secondary)', boxShadow: shadow ? 'var(--kol-shadow-float)' : undefined }
  const edgeLine = `1px solid ${border && !glass ? 'var(--kol-oq-08)' : 'transparent'}`
  const inset = `calc(env(safe-area-inset-${top ? 'top' : 'bottom'}, 0px) + ${TABBAR_PILL_INSET}px)`
  const swipeProps = pill && foldable ? {
    onPointerDown: (e) => { swipe.current.x = e.clientX },
    onPointerUp: (e) => {
      const { x } = swipe.current
      swipe.current.x = null
      if (x != null && Math.abs(e.clientX - x) > FOLD_SWIPE) { swipe.current.swiped = true; setSwipeSide(e.clientX < x ? 'left' : 'right'); setFolded(true) }
    },
    onClickCapture: (e) => { if (swipe.current.swiped) { swipe.current.swiped = false; e.stopPropagation(); e.preventDefault() } },
    style: { touchAction: 'pan-y' },
  } : {}
  if (isFolded) {
    const foldSide = foldSideProp === 'swipe' ? swipeSide : foldSideProp
    const handle = foldTone === 'handle'
    return (
      <button
        type="button"
        aria-label={`Show ${ariaLabel.toLowerCase()}`}
        onClick={() => setFolded(false)}
        className={`kol-mobile-tabbar-tab md:hidden fixed z-[calc(var(--kol-z-sticky)+1)] flex items-center justify-center cursor-pointer ${handle ? '' : material}`.trim()}
        style={{
          [foldSide]: 0,
          [top ? 'top' : 'bottom']: `calc(env(safe-area-inset-${top ? 'top' : 'bottom'}, 0px) + ${TABBAR_PILL_INSET + 8}px)`,
          width: 28, height: 72, padding: 0, border: 'none',
          borderRadius: foldSide === 'left' ? '0 16px 16px 0' : '16px 0 0 16px',
          ...(handle ? { background: 'var(--kol-oq-24)' } : glass ? {} : { background: 'var(--kol-surface-secondary)' }), color: handle ? RAIL_ROW.active : RAIL_ROW.rest,
        }}
      >
        <IconLoader name={foldSide === 'left' ? 'chevron-right' : 'chevron-left'} size={18} />
      </button>
    )
  }
  const inBar = split ? tabs.slice(0, -1) : tabs
  const last = split ? tabs[tabs.length - 1] : null
  const slotW = labels ? TABBAR_PILL_LABEL_TAB : TABBAR_PILL_TAB
  const slotH = labels ? 58 : TABBAR_PILL_TAB
  const ink = (on) => (phone ? (on ? RAIL_ROW.active : RAIL_ROW.rest) : (on ? 'var(--kol-fg-default)' : 'var(--kol-fg-48)'))
  const tip = (t, el) => <Tooltip key={t.id} label={t.label} placement={top ? 'bottom' : 'top'} offset={10} asChild>{el}</Tooltip>
  const slot = (t) => {
    const active = t.selected ?? t.id === value
    if (pill) {
      return tip(t, (
        <button
          key={t.id}
          type="button"
          onClick={() => onChange?.(t.id)}
          aria-current={active ? 'page' : undefined}
          aria-label={t.label}
          className={`flex flex-col items-center justify-center rounded-full cursor-pointer flex-none bg-[var(--slot-bg)] text-[var(--slot-ink)]${dock && !active ? ' hover:bg-[var(--kol-oq-04)] hover:text-[var(--kol-surface-on-primary)]' : ''}${labels ? ' gap-0.5' : ''}`}
          style={{ width: slotW, height: slotH, padding: 0, border: 'none', '--slot-bg': active ? 'var(--kol-oq-16)' : 'transparent', '--slot-ink': ink(active) }}
        >
          {t.icon && <Glyph name={t.icon} size={labels ? 24 : 28} />}
          {labels && <span className="truncate max-w-full px-1.5" style={{ fontFamily: 'var(--kol-type-text-font, var(--kol-font-family-mono))', fontSize: 11, lineHeight: 1.2, fontWeight: 600 }}>{t.label}</span>}
        </button>
      ))
    }
    return (
      <button
        key={t.id}
        type="button"
        onClick={() => onChange?.(t.id)}
        aria-current={active ? 'page' : undefined}
        aria-label={phone ? t.label : undefined}
        className="flex-1 min-w-0 flex flex-col items-center justify-center gap-1 cursor-pointer"
        style={{ background: 'transparent', border: 'none', color: ink(active) }}
      >
        {t.icon && <Glyph name={t.icon} size={phone ? 24 : 18} />}
        {!phone && <span className="kol-helper-10 truncate max-w-full px-1">{t.label}</span>}
      </button>
    )
  }
  const closeX = phone && !split && (
    <button
      type="button"
      aria-label="Close"
      aria-hidden={!isCollapsed}
      tabIndex={isCollapsed ? 0 : -1}
      onClick={onExpand}
      className="absolute flex items-center justify-center rounded-full cursor-pointer"
      style={{
        ...(pill ? { right: 4, top: 4, width: TABBAR_PILL_TAB, height: TABBAR_PILL_TAB } : { right: 0, top: 0, bottom: 0, width: `${100 / tabs.length}%` }),
        background: 'transparent', border: 'none', color: RAIL_ROW.active,
        opacity: isCollapsed ? 1 : 0, pointerEvents: isCollapsed ? 'auto' : 'none', transition: `opacity ${COLLAPSE_MS}ms ease`,
      }}
    >
      <IconLoader name="x" size={pill ? 28 : 24} />
    </button>
  )
  const row = (
    <div className={`flex items-stretch ${pill ? 'flex-none' : 'flex-1 min-w-0'}`} style={{ gap: pill && !labels ? TABBAR_PILL_GAP : undefined, opacity: isCollapsed ? 0 : 1, pointerEvents: isCollapsed ? 'none' : 'auto', transition: `opacity ${COLLAPSE_MS}ms ease` }}>
      {inBar.map(slot)}
    </div>
  )
  if (!pill) {
    return (
      <nav
        className={`${phone ? 'kol-mobile-tabbar md:hidden fixed inset-x-0 bottom-0 z-[var(--kol-z-sticky)] ' : ''}flex items-stretch ${className}`.trim()}
        style={phone ? {
          height: TABBAR_H,
          background: 'var(--kol-surface-primary)',
          borderTop: '1px solid var(--kol-oq-08)',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        } : { height: TABBAR_H }}
        aria-label={ariaLabel}
      >
        {row}
        {closeX}
      </nav>
    )
  }
  const barW = W - (split ? TABBAR_PILL_SPLIT_GAP + TABBAR_PILL_H : 0)
  return (
    <nav
      {...swipeProps}
      className={`kol-mobile-tabbar kol-mobile-tabbar-pill ${dock ? 'hidden md:flex' : 'md:hidden'} fixed z-[calc(var(--kol-z-sticky)+1)] flex items-stretch ${className}`.trim()}
      style={{
        height: TABBAR_PILL_H,
        gap: TABBAR_PILL_SPLIT_GAP,
        ...(dock
          ? { left: 'calc(var(--kol-shell-rail-width, 48px) + 64px)', bottom: 64 }
          : trailing ? { left: `calc(50% - ${W / 2}px)`, [top ? 'top' : 'bottom']: inset }
          : { right: `calc(50% - ${W / 2}px)`, [top ? 'top' : 'bottom']: inset }),
        ...swipeProps.style,
      }}
      aria-label={ariaLabel}
    >
      <div
        className={`relative flex items-center rounded-full overflow-hidden ${material}`.trim()}
        style={{
          height: TABBAR_PILL_H,
          width: isCollapsed && !split ? TABBAR_PILL_H : trailing ? 'auto' : barW,
          padding: labels ? 3 : 4,
          border: edgeLine,
          ...solidLook,
          opacity: isCollapsed && split ? 0 : 1,
          pointerEvents: isCollapsed && split ? 'none' : undefined,
          transition: `width ${COLLAPSE_MS}ms ease, opacity ${COLLAPSE_MS}ms ease`,
        }}
      >
        {row}
        {trailing && !isCollapsed && <div className="flex flex-none items-center pl-3 pr-4">{trailing}</div>}
        {closeX}
      </div>
      {split && tip(isCollapsed ? { id: last.id, label: 'Close' } : last, (
        <button
          key={last.id}
          type="button"
          onClick={() => (isCollapsed ? onExpand?.() : onChange?.(last.id))}
          aria-current={!isCollapsed && (last.selected ?? last.id === value) ? 'page' : undefined}
          aria-label={isCollapsed ? 'Close' : last.label}
          className={`flex items-center justify-center rounded-full cursor-pointer flex-none ${material}`.trim()}
          style={{ width: TABBAR_PILL_H, height: TABBAR_PILL_H, padding: 0, border: edgeLine, ...solidLook, color: ink(isCollapsed || (last.selected ?? last.id === value)) }}
        >
          {isCollapsed ? <IconLoader name="x" size={labels ? 24 : 28} /> : <Glyph name={last.icon} size={labels ? 24 : 28} />}
        </button>
      ))}
    </nav>
  )
}

function UnderlineTabs({ tabs, value, onChange, wrap, type, iconComponent: Glyph = IconLoader }) {
  const md = type === 'sans' || type === 'mono-light'
  const listRef = useRef(null)
  const activeIdx = tabs.findIndex((t) => t.id === value)

  const onKeyDown = (e) => {
    if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || !tabs.length) return
    e.preventDefault()
    const dir = e.key === 'ArrowRight' ? 1 : -1
    const next = ((activeIdx === -1 ? 0 : activeIdx) + dir + tabs.length) % tabs.length
    onChange?.(tabs[next].id)
    listRef.current?.querySelectorAll('[role="tab"]')[next]?.focus()
  }

  return (
    <div className={`flex items-stretch gap-4 ${wrap ? 'min-h-10' : 'h-10'}`}>
      <div ref={listRef} role="tablist" onKeyDown={onKeyDown} className={`flex items-stretch ${md ? 'gap-6' : 'gap-4'}${wrap ? ' flex-wrap gap-y-1' : ''}`}>
        {tabs.map((t, i) => {
          const isActive = t.id === value
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-active={isActive || undefined}
              tabIndex={isActive || (activeIdx === -1 && i === 0) ? 0 : -1}
              onClick={() => onChange?.(t.id)}
              className={[
                `group ${md ? `${type === 'sans' ? 'kol-tab-sans' : 'kol-tab-mono-light'} kol-sans-body-02 font-light gap-2.5 border-b` : 'kol-mono-12 gap-2 border-b-2'} flex items-center cursor-pointer`,
                isActive
                  ? 'text-oq-96 border-fg'
                  : 'text-oq-48 hover:text-oq-80 border-transparent',
              ].join(' ')}
            >
              {t.icon && <Glyph name={t.icon} size={md ? 20 : 16} className={isActive ? 'text-oq-96' : 'text-oq-48 group-hover:text-oq-80'} />}
              {t.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
