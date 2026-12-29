import { Menu, MenuMore, MenuTrigger, TabsRow, useMobile } from '@kolkrabbi/kol-component'
import Card from './Card.jsx'

/**
 * ChartHead: The row over a chart. The chart's title, the views to pick from and the series drawn.
 *
 * On mobile the views and the series are one menu at the title's right end.
 *
 * @param {ReactNode} title             the chart's title
 * @param {string}    view              the open view's `id`
 * @param {Array}     views             `[{ id, label }]`
 * @param {Function}  onView            `(id) => void`
 * @param {Array}     [seriesOptions]   `[{ key, label, color }]`, the series a view can draw together
 * @param {Array}     [picked]          the picked series' keys
 * @param {Function}  [onPicked]        `(keys) => void`
 * @param {string}    [seriesView='combined']  the view the series belong to; on mobile they are listed while it is open
 */
export default function ChartHead({ title, view, views, onView, seriesOptions = [], picked = [], onPicked, seriesView = 'combined' }) {
  const mobile = useMobile()
  const shown = views.find((v) => v.id === view)?.label ?? title
  const series = seriesOptions.map((c) => {
    const on = picked.includes(c.key)
    return { key: c.key, label: c.label, checked: on, icon: <span className="w-2 h-2 rounded-full" style={{ background: c.color }} />, onClick: () => onPicked?.(on ? picked.filter((k) => k !== c.key) : [...picked, c.key]) }
  })
  if (mobile) return (
    <div className="pb-4">
      <header className="flex h-9 items-center justify-between gap-2 border-b border-[color:var(--kol-kolbox-line,var(--kol-fg-08))]">
        <span className="relative flex h-full min-w-0 items-center kol-dash-text kol-dash-text--tab text-[var(--kol-ui-row-ink,var(--kol-fg-96))]">
          <span className="truncate">{shown}</span>
          <span className="absolute inset-x-0 -bottom-px h-0.5 bg-fg-96" />
        </span>
        <span className="-mr-[14px] flex shrink-0">
          <Menu align="end" minWidth={200} offset={8} trigger={({ open, props }) => <MenuTrigger open={open} iconOnly="more" aria-label="Chart" {...props} />} items={[
            { heading: 'Chart' },
            ...views.map((v) => ({ key: v.id, label: v.label, checked: v.id === view, current: v.id === view, onClick: () => onView?.(v.id) })),
            ...(view === seriesView && series.length ? [{ divider: true }, { heading: 'Series' }, ...series] : []),
          ]} />
        </span>
      </header>
    </div>
  )
  return (
    <div className="pb-4">
      <Card.Head title={shown} rightPad="pb-6" right={<div className="flex items-center gap-1">
        <TabsRow variant="chip" size="xs" value={view} onChange={onView} ariaLabel="Chart" tabs={views} />
        <MenuMore label="Series" minWidth={200} items={series} />
      </div>} />
    </div>
  )
}
