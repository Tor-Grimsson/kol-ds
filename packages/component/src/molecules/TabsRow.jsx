import { useLayoutEffect, useRef } from 'react'
import useScrollFade from '../hooks/useScrollFade.js'
import Button from '../atoms/Button.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Tooltip } from '../utilities/Popover.jsx'

export function TabsTrack({ tabs = [], value, onChange, size = 'xs', className = '', choice = false, fill, ariaLabel }) {
  const md = size === 'md'
  const wide = fill ?? choice
  const share = wide || (md && !choice)
  const cell = fill ? 'flex-1' : share ? 'min-w-0 flex-1' : choice ? 'flex-1' : 'flex-none'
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
    <div role={choice ? 'group' : 'tablist'} aria-label={ariaLabel} onKeyDown={choice ? undefined : onKeyDown} className={`kol-tabs-track kol-tabs-track--${md ? 'md' : 'sm kol-tabs--kolbox-sm'} ${wide ? 'flex w-full' : choice ? 'flex' : 'inline-flex'} items-center ${md ? 'h-8' : choice ? '' : 'gap-px'} ${choice ? 'kol-tabs-track--choice p-0!' : 'p-[var(--kol-tabs-track-inset)]'} ${className}`}>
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
            className={`kol-tabs-tab${on ? ' is-active' : ''} flex h-full ${cell} items-center justify-center ${md ? 'px-2' : fill ? 'px-0.5' : 'px-3'} whitespace-nowrap`}
          >
            {label}
          </ButtonBase>
        )
        return tooltip ? <span key={v} className={`flex h-full ${cell} [&>span]:h-full [&>span]:flex-1 [&_button]:w-full`}>{<Tooltip label={tooltip}>{tab}</Tooltip>}</span> : tab
      })}
    </div>
  )
}

/**
 * TabsRow: Tabs that switch what a page shows. A row of tabs that switches what a page shows, with the one you are on lit.
 *
 * @param {Array}                                        tabs                     `{ id, label, icon }` for each; `value` works in place of `id`; `chip`: a tab with an `href` is a link, so it opens in a new tab and its address copies
 * @param {string}                                       value                    the tab you are on
 * @param {Function}                                     onChange                 `(id) => void`, on a press or an arrow key
 * @param {'underline'|'chip'|'text'|'track'|'cell'}     [variant='underline']    a line under the lit tab, a fill on it, bright text, a track with the lit tab inside, or `cell`: filled cells sharing the width, each an icon over its word, the lit one on the ground behind the row
 * @param {string|number}                                [size]                   `chip` the control height, `text` the text size, `track` `sm` or `md`; `md` on `underline` and `text` sets the words at the control's text step
 * @param {'mono'|'sans'|'mono-light'}                   [type='mono']            `underline`: the tabs' type
 * @param {boolean}                                      [filled=false]           `chip`: every chip shows its fill at rest
 * @param {boolean}                                      [tracked=false]          `text`: wider letter spacing
 * @param {'scroll'|'wrap'}                              [overflow='scroll']      a row too wide scrolls sideways, or breaks onto a second line
 * @param {boolean}                                      [choice=false]           `track`: a choice between options, not tabs; the picked one is darker than the track, edge to edge, with a line around it
 * @param {boolean}                                      [fill]                   `track` and `underline`: the tabs share the width; in a `track` a word wider than its share keeps its width and the others give way
 * @param {ElementType}                                  [iconComponent]          your own icon in place of KOL's, given `{ name, size, className }`
 * @param {ElementType}                                  [linkComponent]          `chip`: a router's Link for the tabs with an `href`, given `to` in place of `href`
 * @param {string}                                       [ariaLabel]              the name of the row
 * @param {string}                                       [className]              extra classes
 */
export default function TabsRow({ tabs: raw = [], value, onChange, variant, look: lookLegacy, type, filled = false, size, tracked = false, overflow = 'scroll', ariaLabel, className, style, iconComponent, linkComponent, choice = false, fill }) {
  if (variant === 'track') return <TabsTrack tabs={raw} value={value} onChange={onChange} size={size} className={className} choice={choice} fill={fill} ariaLabel={ariaLabel} />
  const tabs = raw.map((t) => ({ ...t, id: t.id ?? t.value }))
  const look = variant ?? lookLegacy ?? 'underline'
  const wrap = overflow === 'wrap'
  if (look === 'cell') return <CellTabs tabs={tabs} value={value} onChange={onChange} ariaLabel={ariaLabel} iconComponent={iconComponent} className={className} />
  if (look === 'chip') return <Overflow mode={overflow} value={value}><ChipTabs tabs={tabs} value={value} onChange={onChange} size={size ?? 'xs'} filled={filled} ariaLabel={ariaLabel} linkComponent={linkComponent} className={`${wrap ? 'flex-wrap ' : ''}${className ?? ''}`} /></Overflow>
  if (look === 'text') return <Overflow mode={overflow} value={value}><TextTabs tabs={tabs} value={value} onChange={onChange} size={size ?? 14} tracked={tracked} className={`${wrap ? 'flex-wrap gap-y-2 ' : ''}${className ?? 'gap-6'}`} style={style} /></Overflow>
  return <Overflow mode={overflow} value={value}><UnderlineTabs tabs={tabs} value={value} onChange={onChange} wrap={wrap} type={type ?? 'mono'} size={size} fill={fill} iconComponent={iconComponent} /></Overflow>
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

function ChipTabs({ tabs, value, onChange, size, filled, ariaLabel, linkComponent, className }) {
  return (
    <div className={`flex items-center ${filled ? 'gap-2' : 'gap-1'} ${className}`.trim()} role="tablist" aria-label={ariaLabel}>
      {tabs.map((t) => {
        const active = t.id === value
        return (
          <Button key={t.id} className={`${filled ? 'kol-btn-tab-filled' : 'kol-btn-tab'}${active ? ' kol-btn-pressed' : ''}`} size={size} role="tab" aria-selected={active} data-active={active || undefined} {...(t.href ? { href: t.href, linkComponent } : { onClick: () => onChange?.(t.id) })}>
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

function CellTabs({ tabs, value, onChange, ariaLabel, className = '', iconComponent: Glyph = IconLoader }) {
  const listRef = useRef(null)
  const at = tabs.findIndex((t) => t.id === value)
  const onKeyDown = (e) => {
    if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || !tabs.length) return
    e.preventDefault()
    const next = ((at === -1 ? 0 : at) + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length
    onChange?.(tabs[next].id)
    listRef.current?.querySelectorAll('[role="tab"]')[next]?.focus()
  }
  return (
    <div ref={listRef} role="tablist" aria-label={ariaLabel} onKeyDown={onKeyDown} className={`kol-tabs-cell flex w-full items-stretch ${className}`.trim()}>
      {tabs.map((t, i) => {
        const on = t.id === value
        return (
          <ButtonBase key={t.id} role="tab" aria-selected={on} data-active={on || undefined} tabIndex={on || (at === -1 && i === 0) ? 0 : -1} hover={!on}
            onClick={() => onChange?.(t.id)}
            className={`kol-tabs-cell-tab kol-tab--md group flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 px-2 py-2.5 whitespace-nowrap ${on ? 'bg-transparent text-oq-96' : 'bg-surface-primary text-oq-64 [--kol-press-hover-fg:var(--kol-oq-96)]'}`}>
            {t.icon && <Glyph name={t.icon} size={24} className={on ? 'text-oq-96' : 'text-oq-64 kol-press-icon'} />}
            <span className="min-w-0 max-w-full truncate">{t.label}</span>
          </ButtonBase>
        )
      })}
    </div>
  )
}

function UnderlineTabs({ tabs, value, onChange, wrap, type, size, fill = false, iconComponent: Glyph = IconLoader }) {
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
      <div ref={listRef} role="tablist" onKeyDown={onKeyDown} className={`flex items-stretch ${fill ? 'w-full' : md ? 'gap-6' : 'gap-4'}${wrap ? ' flex-wrap gap-y-1' : ''}`}>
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
                `group ${md ? `${type === 'sans' ? 'kol-tab-sans' : 'kol-tab-mono-light'} kol-sans-body-02 font-light gap-2.5 border-b` : `${size === 'md' ? 'kol-tab--md' : 'kol-mono-12'} gap-2 border-b-2`} flex items-center cursor-pointer${fill ? ' min-w-0 flex-1 justify-center px-2 whitespace-nowrap' : ''}`,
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
