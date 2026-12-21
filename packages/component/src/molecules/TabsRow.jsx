import { useLayoutEffect, useRef, useState } from 'react'
import useScrollFade from '../hooks/useScrollFade.js'
import Button from '../atoms/Button.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { RAIL_ROW } from '../hooks/railRow.js'
import { Tooltip } from '../utilities/Popover.jsx'
import { floatSurfaceClass } from '../utilities/tone.js'

export function TabsTrack({ tabs = [], value, onChange, size = 'xs', className = '', choice = false, fill, ariaLabel }) {
  const md = size === 'md'
  const wide = fill ?? choice
  const share = wide || (md && !choice)
  const cell = share ? 'min-w-0 flex-1' : choice ? 'flex-1' : 'flex-none'
  const ids = tabs.map((t) => (typeof t === 'string' ? t : t.value))
  const first = ids.includes(value) ? value : ids[0]
  const onKeyDown = (e) => {
    if (choice || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return
    const all = [...e.currentTarget.querySelectorAll('[role="tab"]')]
    const live = all.filter((b) => !b.disabled)
    const at = live.indexOf(document.activeElement)
    if (!live.length || at === -1) return
    e.preventDefault()
    const to = live[(at + (e.key === 'ArrowRight' ? 1 : -1) + live.length) % live.length]
    to.focus()
    onChange?.(ids[all.indexOf(to)])
  }
  return (
    <div role={choice ? 'group' : 'tablist'} aria-label={ariaLabel} onKeyDown={choice ? undefined : onKeyDown} className={`kol-tabs-track kol-tabs-track--${md ? 'md' : 'sm kol-tabs--kolbox-sm'} ${wide ? 'flex w-full' : choice ? 'flex' : 'inline-flex'} items-center ${md ? 'h-8' : 'gap-px'} p-[var(--kol-tabs-track-inset)] ${className}`}>
      {tabs.map((t) => {
        const { value: v, label, disabled, ariaLabel: name, tooltip = typeof label === 'string' ? undefined : name } = typeof t === 'string' ? { value: t, label: t } : t
        const on = v === value
        const tab = (
          <ButtonBase
            key={v}
            role={choice ? undefined : 'tab'}
            aria-selected={choice ? undefined : on}
            aria-pressed={choice ? on : undefined}
            tabIndex={choice ? undefined : v === first ? 0 : -1}
            aria-label={name}
            disabled={disabled}
            hover={!on}
            onClick={() => onChange?.(v)}
            className={`kol-tabs-tab${on ? ' is-active' : ''} flex h-full ${cell} items-center justify-center ${md ? 'px-2' : fill ? 'px-1' : 'px-3'} whitespace-nowrap`}
          >
            {label}
          </ButtonBase>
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
 * TabsRow — A row of tabs that switches what a page shows, with the one you are on lit.
 *
 * @param {Array}                                        tabs                     `{ id, label, icon }` for each; `value` works in place of `id`
 * @param {string}                                       value                    the tab you are on
 * @param {Function}                                     onChange                 `(id) => void`, on a press or an arrow key
 * @param {'underline'|'chip'|'text'|'stacked'|'track'}  [variant='underline']    a line under the lit tab, a fill on it, bright text, an icon over a label for a phone's bar, or a track with the lit tab inside
 * @param {string|number}                                [size]                   `chip` the control height, `text` the text size, `track` `sm` or `md`; `md` on `underline` and `text` sets the words at the control's text step
 * @param {'mono'|'sans'|'mono-light'}                   [type='mono']            `underline`: the tabs' type
 * @param {boolean}                                      [filled=false]           `chip`: every chip shows its fill at rest
 * @param {boolean}                                      [tracked=false]          `text`: wider letter spacing
 * @param {'scroll'|'wrap'}                              [overflow='scroll']      a row too wide scrolls sideways, or breaks onto a second line
 * @param {boolean}                                      [choice=false]           `track`: a choice between options, not tabs
 * @param {boolean}                                      [fill]                   `track`: the tabs share the width
 * @param {ElementType}                                  [iconComponent]          your own icon in place of KOL's, given `{ name, size, className }`
 * @param {string}                                       [ariaLabel]              the name of the row
 * @param {ReactNode}                                    [trailing]               `stacked`: something after the tabs, inside the bar
 * @param {'inline'|'phone'}                             [placement='inline']     `stacked`: `phone` fixes the bar to the bottom of a phone's screen
 * @param {'bar'|'pill'}                                 [shape='bar']            `stacked`: across the bottom edge, or a round bar that floats over it
 * @param {boolean}                                      [collapsed=false]        `stacked`: the bar shrinks to one round close button
 * @param {Function}                                     [onExpand]               `stacked`: the close button is pressed
 * @param {'bottom'|'top'}                               [edge='bottom']          pill: the edge it floats on
 * @param {boolean}                                      [border=true]            pill: a hairline around it
 * @param {boolean}                                      [shadow=false]           pill: a shadow, over busy content
 * @param {boolean}                                      [dock=false]             pill: on a desktop, at the bottom left of the content
 * @param {'fill'|'circle'}                              [active='fill']          pill: the lit tab's shape
 * @param {'solid'|'glass-dark'|'glass-light'}           [surface='solid']        pill: its material
 * @param {boolean}                                      [split=false]            pill: the last tab stands apart in its own circle
 * @param {boolean}                                      [labels=false]           pill: a label under each icon
 * @param {boolean}                                      [foldable=false]         pill: a swipe sideways folds it into a tab at the screen's edge
 * @param {boolean}                                      [folded]                 pill: folded or not, when you hold it
 * @param {Function}                                     [onFoldChange]           pill: `(folded) => void`
 * @param {'left'|'right'|'swipe'}                       [foldSide='left']        pill: the edge it folds to
 * @param {'ground'|'handle'}                            [foldTone='ground']      pill: the folded tab in the pill's color or as a grey handle
 * @param {string}                                       [className]              extra classes
 */
export default function TabsRow({ tabs: raw = [], value, onChange, variant, look: lookLegacy, type, trailing, filled = false, placement = 'inline', shape = 'bar', collapsed = false, onExpand, edge, border, shadow, dock, active, foldable, folded, onFoldChange, foldSide, foldTone, surface, split, labels, size, tracked = false, overflow = 'scroll', ariaLabel, className, style, iconComponent, choice = false, fill }) {
  if (variant === 'track') return <TabsTrack tabs={raw} value={value} onChange={onChange} size={size} className={className} choice={choice} fill={fill} ariaLabel={ariaLabel} />
  const tabs = raw.map((t) => ({ ...t, id: t.id ?? t.value }))
  const look = variant ?? lookLegacy ?? 'underline'
  const wrap = overflow === 'wrap'
  if (look === 'chip') return <Overflow mode={overflow} value={value}><ChipTabs tabs={tabs} value={value} onChange={onChange} size={size ?? 'xs'} filled={filled} ariaLabel={ariaLabel} className={`${wrap ? 'flex-wrap ' : ''}${className ?? ''}`} /></Overflow>
  if (look === 'text') return <Overflow mode={overflow} value={value}><TextTabs tabs={tabs} value={value} onChange={onChange} size={size ?? 14} tracked={tracked} className={`${wrap ? 'flex-wrap gap-y-2 ' : ''}${className ?? 'gap-6'}`} style={style} /></Overflow>
  if (look === 'stacked') return <StackedTabs trailing={trailing} tabs={tabs} value={value} onChange={onChange} placement={placement} shape={shape} collapsed={collapsed} onExpand={onExpand} edge={edge} border={border} shadow={shadow} dock={dock} active={active} foldable={foldable} folded={folded} onFoldChange={onFoldChange} foldSide={foldSide} foldTone={foldTone} surface={surface} split={split} labels={labels} ariaLabel={ariaLabel} className={className ?? ''} iconComponent={iconComponent} />
  return <Overflow mode={overflow} value={value}><UnderlineTabs tabs={tabs} value={value} onChange={onChange} wrap={wrap} type={type ?? 'mono'} size={size} iconComponent={iconComponent} /></Overflow>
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

function ChipTabs({ tabs, value, onChange, size, filled, ariaLabel, className }) {
  return (
    <div className={`flex items-center ${filled ? 'gap-2' : 'gap-1'} ${className}`.trim()} role="tablist" aria-label={ariaLabel}>
      {tabs.map((t) => {
        const active = t.id === value
        return (
          <Button key={t.id} className={`${filled ? 'kol-btn-tab-filled' : 'kol-btn-tab'}${active ? ' kol-btn-pressed' : ''}`} size={size} role="tab" aria-selected={active} data-active={active || undefined} onClick={() => onChange?.(t.id)}>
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
        <ButtonBase
          key={opt.id}
          hover={value !== opt.id}
          aria-pressed={value === opt.id}
          data-active={value === opt.id || undefined}
          onClick={() => onChange?.(opt.id)}
          className={`kol-text-tab ${size === 'md' ? 'kol-tab--md' : `kol-helper-${size}`} cursor-pointer select-none`}
          style={tracked ? { letterSpacing: 1 } : undefined}
        >
          {opt.label}
        </ButtonBase>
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
      <ButtonBase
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
      </ButtonBase>
    )
  }
  const inBar = split ? tabs.slice(0, -1) : tabs
  const last = split ? tabs[tabs.length - 1] : null
  const slotW = labels ? TABBAR_PILL_LABEL_TAB : TABBAR_PILL_TAB
  const slotH = labels ? 58 : TABBAR_PILL_TAB
  const ink = (on) => (phone ? (on ? RAIL_ROW.active : RAIL_ROW.rest) : (on ? 'var(--kol-fg-body)' : 'var(--kol-fg-48)'))
  const tip = (t, el) => <Tooltip key={t.id} label={t.label} placement={top ? 'bottom' : 'top'} offset={10} asChild>{el}</Tooltip>
  const slot = (t) => {
    const active = t.selected ?? t.id === value
    if (pill) {
      return tip(t, (
        <ButtonBase
          key={t.id}
          onClick={() => onChange?.(t.id)}
          aria-current={active ? 'page' : undefined}
          aria-label={t.label}
          className={`flex flex-col items-center justify-center rounded-full cursor-pointer flex-none bg-[var(--slot-bg)] text-[var(--slot-ink)]${dock && !active ? ' [--kol-press-hover-bg:var(--kol-oq-04)] [--kol-press-hover-fg:var(--kol-surface-on-primary)]' : ''}${labels ? ' gap-0.5' : ''}`}
          style={{ width: slotW, height: slotH, padding: 0, border: 'none', '--slot-bg': active ? 'var(--kol-oq-16)' : 'transparent', '--slot-ink': ink(active) }}
        >
          {t.icon && <Glyph name={t.icon} size={labels ? 24 : 28} />}
          {labels && <span className="truncate max-w-full px-1.5" style={{ fontFamily: 'var(--kol-type-text-font, var(--kol-font-family-mono))', fontSize: 11, lineHeight: 1.2, fontWeight: 600 }}>{t.label}</span>}
        </ButtonBase>
      ))
    }
    return (
      <ButtonBase
        key={t.id}
        onClick={() => onChange?.(t.id)}
        aria-current={active ? 'page' : undefined}
        aria-label={phone ? t.label : undefined}
        className="flex-1 min-w-0 flex flex-col items-center justify-center gap-1 cursor-pointer"
        style={{ background: 'transparent', border: 'none', color: ink(active) }}
      >
        {t.icon && <Glyph name={t.icon} size={phone ? 24 : 18} />}
        {!phone && <span className="kol-helper-10 truncate max-w-full px-1">{t.label}</span>}
      </ButtonBase>
    )
  }
  const closeX = phone && !split && (
    <ButtonBase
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
    </ButtonBase>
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
        <ButtonBase
          key={last.id}
          onClick={() => (isCollapsed ? onExpand?.() : onChange?.(last.id))}
          aria-current={!isCollapsed && (last.selected ?? last.id === value) ? 'page' : undefined}
          aria-label={isCollapsed ? 'Close' : last.label}
          className={`flex items-center justify-center rounded-full cursor-pointer flex-none ${material}`.trim()}
          style={{ width: TABBAR_PILL_H, height: TABBAR_PILL_H, padding: 0, border: edgeLine, ...solidLook, color: ink(isCollapsed || (last.selected ?? last.id === value)) }}
        >
          {isCollapsed ? <IconLoader name="x" size={labels ? 24 : 28} /> : <Glyph name={last.icon} size={labels ? 24 : 28} />}
        </ButtonBase>
      ))}
    </nav>
  )
}

function UnderlineTabs({ tabs, value, onChange, wrap, type, size, iconComponent: Glyph = IconLoader }) {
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
            <ButtonBase
              key={t.id}
              role="tab"
              aria-selected={isActive}
              data-active={isActive || undefined}
              tabIndex={isActive || (activeIdx === -1 && i === 0) ? 0 : -1}
              hover={!isActive}
              onClick={() => onChange?.(t.id)}
              className={[
                `group ${md ? `${type === 'sans' ? 'kol-tab-sans' : 'kol-tab-mono-light'} kol-sans-body-02 font-light gap-2.5 border-b` : `${size === 'md' ? 'kol-tab--md' : 'kol-mono-12'} gap-2 border-b-2`} flex items-center cursor-pointer`,
                isActive
                  ? 'text-oq-96 border-fg'
                  : 'text-oq-48 [--kol-press-hover-fg:var(--kol-oq-80)] border-transparent',
              ].join(' ')}
            >
              {t.icon && <Glyph name={t.icon} size={md ? 20 : 16} className={isActive ? 'text-oq-96' : 'text-oq-48 kol-press-icon'} />}
              {t.label}
            </ButtonBase>
          )
        })}
      </div>
    </div>
  )
}
