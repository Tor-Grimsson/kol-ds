import { createElement, isValidElement, useState } from 'react'
import { Button, Card, Menu, MenuTrigger, Progress, RailHeader, Schedule, StatusBar, TabsRow, Tag, useMobile } from '@kolkrabbi/kol-component'
import { PhoneChips } from '@kolkrabbi/kol-shell'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { KanbanColumn, TaskCard, DashboardWall } from '@kolkrabbi/kol-dashboards'

const TABS = [
  { value: 'tasks', label: 'Tasks', icon: 'checklist' },
  { value: 'projects', label: 'Projects', icon: 'folder' },
  { value: 'calendar', label: 'Calendar', icon: 'calendar' },
]

const WALL = 'not-data-wall:bg-transparent! not-data-wall:[&_.kol-dash-wall-grid]:px-8! mobile:not-data-wall:[&_.kol-dash-wall-grid]:px-(--kol-phone-margin)! mobile:[&_.kol-dash-wall-foot>section+section]:mt-8'

const menuRows = (items) => items.map(({ onPress, sub, ...row }) => ({ ...row, items: sub?.length ? menuRows(sub) : undefined, onClick: onPress }))
const words = (x) => (Array.isArray(x) ? x.join('  /  ') : x)

const toDate = (d) => (d instanceof Date ? d : new Date(d ?? Date.now()))

/**
 * FolioDashboard: Folio's dashboard, one component taking data (FolioDashboardShared, kol-website, 2026-12-15).
 * The bar, a Kanban lane per `lanes` entry with the project card beside them, the schedule, the footer. Nothing is
 * fetched: the DS fixture passes sample data, record passes its board.
 *
 * @param {string} name  the board's name, in a RailHeader
 * @param {{label: string, icon?: string}} status  its save state, under the name
 * @param {Array} menuItems  `[{ label, icon?, onPress, sub? }]`, the menu the name opens
 * @param {Array<{id, title, tasks: Array<{id, title, date?, chip?, done?}>}>} lanes
 * @param {(laneId, taskId) => void} onToggle  a row's checkbox
 * @param {{eyebrow, status, title, description, progress: {label, pct, note}, action, onAction}} project  a Card beside the lanes; none, no card
 * @param {Date|string} week, {(Date) => void} onWeek:  a day in the schedule's shown period; uncontrolled when `week` is left out
 * @param {Date|string} today
 * @param {Array} events, {Array} running:  Schedule's
 * @param {{start, end}} footer  the StatusBar's left and right; an array joins with ` / `
 * @param {Array<{value, label, icon, element?}>} tabs  a tab with `element` draws the host's body under the bar
 * @param {string} tab, {Function} onTab:  controlled when `tab` is given
 * @param {{label, onPress, icon?}} action  the bar's primary action
 * @param {boolean} wall  the board is kol-dashboards' `DashboardWall`, one screen for a big monitor (DashboardWall, 2026-12-17):
 *   under the same bar as every page; the keys 1 to 9 open the tabs with an `element`. With it `onToggle`,
 *   `onAdd`, `onEdit`, `onMove` and `onRemove` take `(kind, next, prev)`, the item as it becomes; an event takes `end`,
 *   a task `source`; `pulse`, `projects`, `late`, `signedOut`, `onSignIn`, `working`, `done`, `wallMode`,
 *   `onWallMode` and `now` are DashboardWall's
 *
 * The bar is one on every tab: the name, the tabs and the action, 32 in from the page's edge, where the path starts. On
 * mobile its tabs are a row of pills, and the lanes stand in one column. The wall stands on the page's own ground.
 */
export default function FolioDashboard({
  name, status, menuItems, lanes = [], onToggle, project, week, today, onWeek, events = [], running = [],
  footer, tabs = TABS, tab, onTab, action, className = '', wall = false, ...wallProps
}) {
  const [ownTab, setOwnTab] = useState(tabs[0]?.value ?? 'tasks')
  const [ownWeek, setOwnWeek] = useState(() => toDate(today))
  const current = tab ?? ownTab
  const shown = toDate(week ?? ownWeek)
  const pickTab = (v) => { if (tab === undefined) setOwnTab(v); onTab?.(v) }
  const goWeek = (d) => { if (week === undefined) setOwnWeek(d); onWeek?.(d) }
  const host = tabs.find((t) => t.value === current)?.element
  const phone = useMobile()
  const cols = phone ? 'minmax(0, 1fr)' : `repeat(${Math.max(lanes.length, 1)}, minmax(0, 1fr))${project ? ' 320px' : ''}`

  const heading = menuItems?.length > 0 ? (
    <Menu offset={8} minWidth={220} items={[{ heading: name }, ...menuRows(menuItems)]}
      trigger={({ open, props }) => <MenuTrigger open={open} iconRight="chevron-down" aria-haspopup="menu" {...props}>{name}</MenuTrigger>} />
  ) : name
  const saved = status?.label && (
    <span className="inline-flex items-center gap-1">{status.icon && <IconLoader name={status.icon} size={16} />}{status.label}</span>
  )

  const board = wall && host == null && (
    <DashboardWall {...wallProps} lanes={lanes} events={events} onToggle={onToggle} className={WALL}
      pages={tabs.filter((t) => t.element).map(({ value, label }) => ({ value, label }))} onPage={pickTab} />
  )

  return (
    <div className={`flex min-h-0 flex-1 flex-col ${className}`.trim()} data-workbox-board>
      <div className="flex min-h-16 shrink-0 items-center gap-4 px-8 mobile:min-h-0 mobile:flex-col mobile:items-stretch mobile:px-(--kol-phone-margin) mobile:pb-4" data-dashboard-bar>
        {phone && tabs.length > 1 && <PhoneChips ariaLabel="Dashboard pages" chips={tabs.map(({ value, label }) => ({ value, label }))} value={current} onChange={pickTab} flush />}
        <div className="flex min-w-0 flex-1 items-center gap-4">
          {name != null && (phone
            ? <div className="flex min-w-0 flex-col gap-0.5"><span className="kol-ui-title truncate">{heading}</span>{saved && <span className="kol-ui-help text-oq-64">{saved}</span>}</div>
            : <RailHeader title={heading} subtitle={saved} />)}
          <div className="flex min-w-0 flex-1 justify-center">
            {!phone && <TabsRow tabs={tabs.map(({ element, ...t }) => t)} value={current} onChange={pickTab} />}
          </div>
          {action && <Button size="md" iconLeft={action.icon ?? 'plus'} onClick={action.onPress}>{action.label}</Button>}
        </div>
      </div>
      {board ? (phone ? <div data-density="desk" className="[&_.kol-dash-wall-grid]:[--u:8px]!">{board}</div> : board) : (
        <div className="flex flex-col gap-6 px-8 py-6 mobile:gap-4 mobile:px-(--kol-phone-margin) mobile:py-0">
        {host != null ? (isValidElement(host) ? host : createElement(host)) : (
          <>
            <div className="grid gap-4 items-start" style={{ gridTemplateColumns: cols }}>
              {lanes.map((l) => (
                <KanbanColumn key={l.id} title={l.title} count={l.tasks.length}>
                  {l.tasks.map((t) => <TaskCard key={t.id} size="sm" title={t.title} date={t.date} chip={t.chip} done={!!t.done} onToggle={() => onToggle?.(l.id, t.id)} />)}
                </KanbanColumn>
              ))}
              {project && (
                <Card
                  title={project.title}
                  description={project.eyebrow}
                  action={project.status && <Tag hash={false}>{project.status}</Tag>}
                  footer={project.action && <Button variant="primary" onClick={project.onAction} iconRight="arrow-right" className="ml-auto">{project.action}</Button>}
                >
                  {project.description}
                  {project.progress && <Progress className="mt-4" value={project.progress.pct} ariaLabel={project.progress.label} caption={[project.progress.label, project.progress.note].filter(Boolean).join(', ')} />}
                </Card>
              )}
            </div>
            <Schedule date={shown} onDate={goWeek} today={today} events={events} running={running} />
            {footer && <StatusBar variant="page" left={words(footer.start)}><span>{words(footer.end)}</span></StatusBar>}
          </>
        )}
        </div>
      )}
    </div>
  )
}
