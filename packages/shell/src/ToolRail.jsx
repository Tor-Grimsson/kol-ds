import { useEffect, useRef, useState } from 'react'
import { Button, Menu, Toggle, ToolSplit } from '@kolkrabbi/kol-component'

/* taxonomy-ok: molecule, a bar of ToolSplits, or of Toggles with words */

const HOLD = 400
const warned = new Set()
const warnOnce = (text) => { if (import.meta.env?.DEV && !warned.has(text)) { warned.add(text); console.warn(text) } }
const LIT = 'bg-(--kol-accent-primary)! text-(--kol-accent-on-primary)!'
const PLAIN = 'text-(--kol-surface-on-primary)!'
const WORD_MENU = {
  open: '[--kol-btn-tone-bg:var(--kol-accent-tint)] [--kol-btn-tone-fg:var(--kol-accent-primary)]',
  lit: `${LIT} [--kol-btn-tone-bg:var(--kol-accent-primary)] [--kol-btn-tone-fg:var(--kol-accent-on-primary)]`,
  rest: `${PLAIN} hover:[--kol-btn-tone-bg:var(--kol-ui-field)] [--kol-btn-tone-fg:var(--kol-surface-on-primary)]`,
}
const rowsOf = (tools, value) => [tools.map((t) => ({ id: t.id, icon: t.icon, label: t.label, shortcut: t.kbd, disabled: t.disabled, check: t.id === value }))]

/** The line between two groups of tools. */
export const ToolRailRule = ({ vertical = false, small = false }) => (
  <span className={`kol-tool-rail-rule shrink-0 ${vertical ? `h-px ${small ? 'w-4' : 'w-6'}` : `w-px ${small ? 'h-4' : 'h-6'}`}`} />
)

function HoldTool({ size, menuLabel, open, onOpen, ...tool }) {
  const anchor = useRef(null), timer = useRef(0), held = useRef(false)
  const drop = () => clearTimeout(timer.current)
  return (
    <span ref={anchor} className="relative inline-flex touch-none select-none text-(--kol-surface-on-primary) has-[[aria-pressed=true]]:text-(--kol-accent-on-primary)"
      onPointerDown={(e) => { held.current = false; drop(); if (e.button === 0 && !tool.disabled) timer.current = setTimeout(() => { held.current = true; onOpen(anchor.current) }, HOLD) }}
      onPointerUp={drop} onPointerLeave={drop} onPointerCancel={drop} onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => { if (e.key === 'ArrowRight' && !tool.disabled) { e.preventDefault(); onOpen(anchor.current) } }}
      onClickCapture={(e) => { if (held.current && e.detail > 0) e.stopPropagation(); held.current = false }}>
      <ToolSplit {...tool} size={size} tooltipPlacement="right" aria-haspopup="menu" aria-expanded={open} aria-description={menuLabel} />
      <svg aria-hidden data-fold width="4" height="4" viewBox="0 0 4 4" className="pointer-events-none absolute right-0.5 bottom-0.5 opacity-70"><path d="M0 4L4 4L4 0Z" fill="currentColor" /></svg>
    </span>
  )
}

/**
 * ToolRail: The editor's tools in one bar. Along the bottom or down the side.
 *
 * Each tool is named in a tooltip with its key. A tool with `more` has a chevron that opens the others of its group, and the
 * bar shows the one last picked. Down the side it has a small triangle instead: hold it, or press the right arrow key.
 * Labels are words with their icon, 24 high in a bar of 40; down the side they are the icon alone.
 *
 * @param {Array} [tools=[]]  `[{ id, icon, label, kbd, more, disabled }]` in order; `{ divider: true }` draws a line and a tool with `onClick` is an action, in grey with `lit` while what it switches is on
 * @param {string} [value]  the id of the tool in use; unset, none is lit
 * @param {Function} [onChange]  `(id) => void`
 * @param {'horizontal'|'vertical'} [orientation='horizontal']  along the bottom, or down the side
 * @param {'tools'|'labels'} [variant='tools']  icons in a bar of 48, or words with their icon in a bar of 40, as for a mode's own tools
 * @param {Function} [onClose]  with `variant="labels"`: an X at the end
 * @param {string} [closeLabel='Done']  the X's name
 * @param {Function} [onVariants]  `(tool, button) => void`, when you open a group's menu yourself
 * @param {string} [variantsOpen]  the id of the tool whose menu you have open
 * @param {ReactNode} [end]  after a line at the end, as the timeline
 * @param {ReactNode} [children]  your own ToolSplits in place of `tools`
 * @param {string} [className]  on the bar
 */
export default function ToolRail({ tools = [], value, onChange, orientation = 'horizontal', variant = 'tools', labels: oldLabels, size: oldSize, onClose, closeLabel = 'Done', onVariants, variantsOpen, end, children, className = '' }) {
  const [open, setOpen] = useState(null)
  const [last, setLast] = useState({})
  const bar = useRef(null)
  useEffect(() => { if (bar.current?.parentElement?.closest('[data-kol-dock]')) warnOnce('ToolRail: a bar inside a bar. The dock holds tools, or a Transport, never one inside the other') }, [])
  if (variant === 'dock') warnOnce('ToolRail: variant="dock" is now variant="tools", the default')
  if (oldLabels != null) warnOnce('ToolRail: labels is now variant="labels"')
  if (oldSize != null) warnOnce('ToolRail: size is gone, the bar has one size')
  const labels = variant === 'labels' || !!oldLabels
  const vertical = orientation === 'vertical'
  const small = labels && vertical
  const words = labels && !vertical
  const size = small ? 'xs' : 'md'
  const rule = (key) => <ToolRailRule key={key} vertical={vertical} small={small} />
  const row = vertical ? 'flex-col' : 'mobile:flex-wrap mobile:justify-center'
  const hosted = !!onVariants
  const isOpen = (t) => (hosted ? variantsOpen === t.id : open?.id === t.id)
  const openGroup = (t, anchor) => (hosted ? onVariants(t, anchor) : setOpen((was) => (was?.id === t.id ? null : { id: t.id, anchor })))
  const press = (t, group) => { if (t.onClick) return t.onClick(); if (group) setLast((was) => ({ ...was, [group.id]: t.id })); onChange?.(t.id) }
  const group = open && tools.find((t) => t.id === open.id)

  const word = (t) => {
    if (!t.more?.length) {
      return <Toggle key={t.id} icon={t.icon} iconOn={t.icon} pressed={value != null && value === t.id} disabled={t.disabled} onChange={() => press(t)} className={value != null && value === t.id ? LIT : PLAIN}>{t.label}</Toggle>
    }
    const look = isOpen(t) ? 'open' : t.more.some((m) => value != null && m.id === value) ? 'lit' : 'rest'
    return (
      <Button key={t.id} variant="ghost" iconLeft={t.icon} iconRight="chevron-down" disabled={t.disabled} aria-haspopup="menu" aria-expanded={isOpen(t)}
        onClick={(e) => openGroup(t, e.currentTarget)} className={WORD_MENU[look]}>{t.label}</Button>
    )
  }

  const tool = (t) => {
    if (t.onClick && !t.more?.length) return <ToolSplit key={t.id} size={size} icon={t.icon} label={t.label} shortcut={t.kbd} disabled={t.disabled} lit={!!t.lit} onClick={t.onClick} tooltipPlacement={vertical ? 'right' : undefined} />
    const shown = t.more?.find((m) => value != null && m.id === value) ?? (hosted ? undefined : t.more?.find((m) => m.id === last[t.id])) ?? (t.icon ? t : t.more?.[0] ?? t)
    const at = { size, icon: shown.icon ?? t.icon, label: shown.label ?? t.label, shortcut: shown.kbd, disabled: t.disabled, pressed: value != null && value === shown.id, onClick: () => press(shown, t.more && t) }
    if (!t.more?.length) return <ToolSplit key={t.id} {...at} tooltipPlacement={vertical ? 'right' : undefined} />
    const menu = { menuLabel: `${t.label} tools` }
    if (vertical) return <HoldTool key={t.id} {...at} {...menu} open={isOpen(t)} onOpen={(el) => openGroup(t, el)} />
    return hosted
      ? <ToolSplit key={t.id} {...at} {...menu} menuOpen={isOpen(t)} onMenu={(e) => openGroup(t, e.currentTarget)} />
      : <ToolSplit key={t.id} {...at} {...menu} placement="top-start" groups={rowsOf(t.more, value)} onSelect={(r) => press(t.more.find((m) => m.id === r.id), t)} />
  }

  return (
    <div ref={bar} data-kol-dock className={`kol-tool-rail--dock kol-overlay-surface inline-flex items-center gap-2 p-2 ${vertical ? '' : 'mobile:max-w-full'} ${row} ${words ? '[--kol-btn-gap:4px] [--kol-btn-px:7px] [&_.kol-toggle]:[--kol-btn-px:8px]' : ''} ${className}`.trim()}>
      <div className={`flex items-center gap-2 ${row}`}>
        {children ?? tools.map((t, i) => (t.divider ? rule(`d${i}`) : words ? word(t) : tool(t)))}
      </div>
      {end && (
        <>
          {rule('end')}
          <div className={`flex items-center gap-1 ${row}`}>{end}</div>
        </>
      )}
      {labels && onClose && (
        <>
          {rule('close')}
          {vertical
            ? <ToolSplit size="xs" tooltipPlacement="right" icon="multiply" label={closeLabel} onClick={onClose} />
            : <Button variant="ghost" iconOnly="multiply" aria-label={closeLabel} onClick={onClose} className={PLAIN} />}
        </>
      )}
      {group && (
        <Menu aria-label={`${group.label} tools`} anchor={open.anchor} placement={vertical ? 'right-start' : 'top-start'} offset={12} open onOpenChange={(on) => !on && setOpen(null)}
          groups={rowsOf(group.more, value)} onSelect={(r) => { press(group.more.find((m) => m.id === r.id), group); setOpen(null) }} />
      )}
    </div>
  )
}
