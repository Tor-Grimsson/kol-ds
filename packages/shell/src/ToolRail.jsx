import { useState } from 'react'
import { Button, ButtonSplit, KbdKeys, Tooltip, MenuPanel, MenuList, PopoverPanel, usePopover, floatSurfaceClass, ToolRailSlot } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: molecule — a column of float Buttons, each named by the float Tooltip */

function ToolRailDefault({ tools = [], value, onChange, surface = 'solid', more, orientation = 'vertical', end, search, className = '' }) {
  const row = orientation === 'horizontal'
  if (more?.length && !row) {
    return (
      <div className={`inline-flex flex-col items-center gap-4 ${className}`.trim()}>
        <ToolRailDefault tools={tools} value={value} onChange={onChange} surface={surface} />
        <ToolMore items={more} surface={surface} />
      </div>
    )
  }
  return (
    <div role="toolbar" aria-orientation={orientation} aria-label="Tools" className={`kol-tool-rail kol-float-chrome inline-flex ${row ? 'flex-row items-center' : 'flex-col'} gap-1 p-1.5 rounded-full ${floatSurfaceClass(surface)} ${className}`.trim()}>
      {tools.map((t) => {
        const shown = t.more?.find((m) => m.id != null && m.id === value) ?? t
        const slot = (
          <Tooltip key={t.id} placement={row ? 'top' : 'right'} offset={12} label={shown.label} shortcut={shown.kbd}>
            <Button variant="ghost" iconOnly={shown.icon} aria-label={shown.label} pressed={shown.id === value || t.id === value}
              onClick={() => (shown.onClick ? shown.onClick() : onChange?.(shown.id))} className="[--kol-tone-fg:var(--kol-oq-96)]" />
          </Tooltip>
        )
        return t.more?.length && row
          ? <span key={t.id} className="inline-flex items-center">{slot}<ToolMore items={t.more} surface={surface} chevron label={`${t.label} tools`} onPick={(m) => (m.onClick ? m.onClick() : onChange?.(m.id))} active={value} /></span>
          : slot
      })}
      {end && <><span aria-hidden className="mx-2 h-6 w-px shrink-0 bg-fg-08" />{end}</>}
      {search && <><span aria-hidden className="mx-2 h-6 w-px shrink-0 bg-fg-08" /><ToolSearchPill {...search} /></>}
    </div>
  )
}

function ToolSearchPill({ onPress, kbd = '⌘K', label = 'Search', pressed }) {
  return (
    <Tooltip placement="top" offset={12} label={label} shortcut={kbd}>
      <Button variant="ghost" aria-label={label} pressed={pressed} onClick={onPress}
        className={`kol-tool-search gap-2 ${kbd ? 'px-4' : 'px-2.5'} bg-[var(--kol-app-well)] [--kol-tone-fg:var(--kol-oq-96)]`}>
        <IconLoader name="search" size="var(--kol-app-ic)" />
        {kbd && <span className="kol-app-panel">{kbd}</span>}
      </Button>
    </Tooltip>
  )
}

function ToolMore({ items, surface, chevron = false, label = 'More tools', onPick, active }) {
  const [open, setOpen] = useState(false)
  const pop = usePopover({ open, onOpenChange: setOpen, placement: chevron ? 'top-start' : 'right-start', offset: 12 })
  return (
    <>
      <span ref={pop.refs.setReference} {...pop.getReferenceProps()} className={chevron ? 'inline-flex' : `kol-float-chrome inline-flex rounded-full ${floatSurfaceClass(surface)}`}>
        <Button variant="ghost" iconOnly={chevron ? 'chevron-down' : 'more-vertical'} aria-label={label} pressed={open}
          className={chevron ? 'kol-tool-chevron [--kol-tone-fg:var(--kol-oq-64)]' : '[--kol-tone-fg:var(--kol-oq-96)]'} />
      </span>
      {open && (
        <PopoverPanel popover={pop} panel={false} focus={false}>
          <MenuPanel className="min-w-[200px]">
            <MenuList items={items.map((it) => ({ key: it.label, rowClass: 'kol-menu-row kol-helper-12', kbd: it.kbd, disabled: it.disabled,
              indicator: chevron && it.id != null && it.id === active ? 'dot' : undefined,
              iconLeft: it.icon && <IconLoader name={it.icon} size={16} className="text-oq-88" />, label: it.label,
              onClick: () => { setOpen(false); onPick ? onPick(it) : it.onClick?.() } }))} />
          </MenuPanel>
        </PopoverPanel>
      )}
    </>
  )
}

function ToolRailDock({ tools = [], value, onChange, onVariants, variantsOpen, end, children, className = '' }) {
  const rule = (key) => <span key={key} className="kol-tool-rail-rule h-6 w-px shrink-0" />
  return (
    <div data-kol-dock className={`kol-tool-rail--dock kol-overlay-surface inline-flex items-center gap-2 p-2 max-md:max-w-full max-md:flex-wrap max-md:justify-center ${className}`.trim()}>
      <div className="flex items-center gap-2 max-md:flex-wrap max-md:justify-center">
        {children ??
          tools.map((t, i) => {
            if (t.divider) return rule(`d${i}`)
            if (t.onClick) return <ToolRailSlot key={t.id} icon={t.icon} label={t.label} kbd={t.kbd} disabled={t.disabled} onClick={t.onClick} />
            const current = t.more?.find((v) => v.id === value)
            const icon = current?.icon ?? t.icon
            const label = current?.label ?? t.label
            const kbd = current ? current.kbd : t.kbd
            const active = value === t.id || !!current
            const arm = () => onChange?.(current?.id ?? t.id)
            if (!t.more?.length) return <ToolRailSlot key={t.id} icon={icon} label={label} kbd={kbd} active={active} onClick={arm} />
            return (
              <ButtonSplit key={t.id} iconOnly={icon} aria-label={label} pressed={active} onClick={arm}
                tooltip={kbd ? <>{label}<KbdKeys size="sm" keys={kbd} className="ml-2" /></> : label}
                menuLabel={`${t.label} variants`} menuOpen={variantsOpen === t.id} onMenu={(e) => onVariants?.(t, e.currentTarget)} />
            )
          })}
      </div>
      {end && (
        <>
          {rule('end')}
          <div className="flex items-center gap-1 max-md:flex-wrap max-md:justify-center">{end}</div>
        </>
      )}
    </div>
  )
}

/**
 * ToolRail — The editor's tools in one bar: a floating column, or the dock along the bottom.
 *
 * Each tool is named in a tooltip with its key. In the dock a tool with `more` is a split button: its arrow opens the
 * other tools of its group, and the bar shows the one last picked.
 *
 * @param {Array} tools  `[{ id, icon, label, kbd, more }]` in order; in the dock `{ divider: true }` draws a line and a tool with `onClick` is an action
 * @param {string} value  the id of the tool in use
 * @param {Function} onChange  `(id) => void`
 * @param {'dock'} [variant]  `dock` is the bar of 32 tiles along the bottom; unset, the floating column
 * @param {Function} [onVariants]  dock: `(tool, button) => void`, a tool's arrow pressed; you open its menu there
 * @param {string} [variantsOpen]  dock: the id of the tool whose menu is open
 * @param {ReactNode} [end]  after a line at the end, as Hand or the timeline
 * @param {ReactNode} [children]  dock: your own tiles in place of `tools`
 * @param {'solid'|'glass-dark'|'glass-light'} [surface='solid']  column: what the bar is made of
 * @param {'vertical'|'horizontal'} [orientation='vertical']  column: `horizontal` lays the tools in a row, as on a phone
 * @param {Array} [more]  column: `[{ label, icon, kbd, onClick }]`, a round more button under the bar with these in its menu
 * @param {Object} [search]  column: `{ onPress, kbd, label, pressed }`, a search button at the end
 * @param {string} [className]  on the bar
 */
export default function ToolRail(props) {
  return props.variant === 'dock' ? <ToolRailDock {...props} /> : <ToolRailDefault {...props} />
}
