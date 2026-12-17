import { Button, Menu } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

const TabButton = ({ active, open, children, ...rest }) => (
  <Button
    variant="bare"
    {...rest}
    style={{ height: 'var(--kol-ctl-xs)' }}
    className={`relative inline-flex items-start whitespace-nowrap transition-colors ${active || open ? 'text-[var(--kol-ui-row-ink,var(--kol-fg-96))]' : 'text-[var(--kol-ui-meta-ink,var(--kol-fg-48))] hover:text-[var(--kol-ui-row-ink,var(--kol-fg-80))]'}`}
  >
    <span className="inline-flex items-start kol-dash-text kol-dash-text--tab">{children}</span>
    {active && <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-fg-96" />}
  </Button>
)

export default function Card({ title, tabs, tab, onTab, controls, onExpand, footLeft, footRight, footPad = 'pt-4', className = '', children }) {
  const list = tabs ?? [{ key: 't', label: title }]
  const current = tabs ? tab : 't'
  const pick = onTab ?? (() => {})
  return (
    <section className={`bg-[var(--kol-dash-card-bg,var(--kol-surface-secondary))] rounded flex flex-col min-w-0 ${className}`} style={{ padding: 'var(--kol-pad-card-lg)' }}>
      <header className="flex items-center gap-2 md:gap-4 border-b border-[color:var(--kol-kolbox-line,var(--kol-fg-08))] min-w-0">
        <div className="flex items-end gap-3 md:gap-5 flex-1 min-w-0 overflow-x-auto overflow-y-hidden self-stretch pb-px -mb-px" style={{ scrollbarWidth: 'none' }}>
          {list.map((t) => {
            if (!t.options) return <TabButton key={t.key} active={t.key === current} onClick={() => pick(t.key)}>{t.label}</TabButton>
            const active = t.options.some((o) => o.key === current)
            return (
              <Menu key={t.key} minWidth={t.search ? 280 : undefined} search={t.search ? { empty: t.empty } : undefined}
                trigger={({ open, props }) => (
                  <TabButton active={active} open={open} {...props}>
                    {(t.search ? t : t.options.find((o) => o.key === current) || t).label}
                    <IconLoader name="chevron-down" size={10} className="ml-2" style={{ transform: open ? 'rotate(180deg)' : undefined, transition: 'transform 200ms' }} />
                  </TabButton>
                )}
                items={t.options.map((o) => ({ key: o.key, label: o.label, current: o.key === current, checked: o.key === current, onClick: () => pick(o.key) }))} />
            )
          })}
        </div>
        <div className="flex items-center gap-1 pb-2 shrink-0 box-content" style={{ height: 'var(--kol-ctl-xs)' }}>
          {onExpand && <Button variant="ghost" size="xs" iconOnly="maximize" aria-label="Expand" onClick={onExpand} />}
          {controls}
        </div>
      </header>
      <div className="flex-1 min-h-0 flex flex-col">{children}</div>
      {(footLeft || footRight) && (
        <footer className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-2 ${footPad} kol-dash-text text-[var(--kol-ui-meta-ink,var(--kol-fg-48))]`}>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1 min-w-0">{footLeft}</span>
          <span className="flex items-center gap-4 shrink-0">{footRight}</span>
        </footer>
      )}
    </section>
  )
}

const CardHead = ({ title, right, rightPad = 'pb-2' }) => (
  <header className="flex items-center gap-4 border-b border-[color:var(--kol-kolbox-line,var(--kol-fg-08))] min-w-0">
    <div className="hidden md:flex items-end gap-5 flex-1 min-w-0 self-stretch"><TabButton active>{title}</TabButton></div>
    <div className={`flex items-center gap-4 ${rightPad} shrink-0 box-content md:ml-auto`} style={{ height: 'var(--kol-ctl-xs)' }}>{right}</div>
  </header>
)
Card.Head = CardHead
