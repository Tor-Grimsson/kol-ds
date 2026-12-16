import { createElement, isValidElement, useState } from 'react'
import { CalendarWeek } from '@kolkrabbi/kol-component'
import { TopControlsBar, PeriodNav, FooterStrip } from '@kolkrabbi/kol-shell'
import { KanbanColumn, TaskCard, ProjectCard } from '@kolkrabbi/kol-dashboards'

const TABS = [
  { value: 'tasks', label: 'Tasks', icon: 'checklist' },
  { value: 'projects', label: 'Projects', icon: 'folder' },
  { value: 'calendar', label: 'Calendar', icon: 'calendar' },
]

const DAY = 864e5
const toDate = (d) => (d instanceof Date ? d : new Date(d ?? Date.now()))

/**
 * FolioDashboard — Folio's dashboard, one component taking data (FolioDashboardShared, kol-website, 2026-12-15).
 * The bar, a Kanban lane per `lanes` entry with the project card beside them, the week, the footer. Nothing is
 * fetched: the DS fixture passes sample data, record passes its board.
 *
 * @param {string} name  the capsule's name
 * @param {{label: string, icon?: string}} status  the capsule's save state
 * @param {Array} menuItems  the capsule's menu
 * @param {Array<{id, title, tasks: Array<{id, title, date?, chip?, done?}>}>} lanes
 * @param {(laneId, taskId) => void} onToggle  a row's checkbox
 * @param {object} project  ProjectCard's props; none, no card
 * @param {Date|string} week, {(Date) => void} onWeek:  the shown week; uncontrolled when `week` is left out
 * @param {Date|string} today
 * @param {Array} events, {Array} running:  CalendarWeek's
 * @param {{start, end}} footer  FooterStrip's
 * @param {Array<{value, label, icon, element?}>} tabs  a tab with `element` draws the host's body under the bar
 * @param {string} tab, {Function} onTab:  controlled when `tab` is given
 * @param {{label, onPress, icon?}} action  the bar's primary action
 */
export default function FolioDashboard({
  name, status, menuItems, lanes = [], onToggle, project, week, today, onWeek, events = [], running = [],
  footer, tabs = TABS, tab, onTab, action, className = '',
}) {
  const [ownTab, setOwnTab] = useState(tabs[0]?.value ?? 'tasks')
  const [ownWeek, setOwnWeek] = useState(() => toDate(today))
  const current = tab ?? ownTab
  const shown = toDate(week ?? ownWeek)
  const pickTab = (v) => { if (tab === undefined) setOwnTab(v); onTab?.(v) }
  const goWeek = (d) => { if (week === undefined) setOwnWeek(d); onWeek?.(d) }
  const host = tabs.find((t) => t.value === current)?.element
  const cols = `repeat(${Math.max(lanes.length, 1)}, minmax(0, 1fr))${project ? ' 320px' : ''}`

  return (
    <div className={`flex flex-col gap-6 p-6 ${className}`.trim()} data-workbox-board>
      <TopControlsBar
        document={name != null ? { name, status: status?.label, statusIcon: status?.icon, menuItems } : undefined}
        tabs={tabs.map(({ element, ...t }) => t)}
        tab={current}
        onTab={pickTab}
        action={action}
      />
      {host != null ? (isValidElement(host) ? host : createElement(host)) : (
        <>
          <div className="grid gap-4 items-start" style={{ gridTemplateColumns: cols }}>
            {lanes.map((l) => (
              <KanbanColumn key={l.id} title={l.title} count={l.tasks.length}>
                {l.tasks.map((t) => <TaskCard key={t.id} size="sm" title={t.title} date={t.date} chip={t.chip} done={!!t.done} onToggle={() => onToggle?.(l.id, t.id)} />)}
              </KanbanColumn>
            ))}
            {project && <ProjectCard {...project} />}
          </div>
          <div className="flex flex-col gap-4">
            <PeriodNav onPrev={() => goWeek(new Date(shown.getTime() - 7 * DAY))} onNext={() => goWeek(new Date(shown.getTime() + 7 * DAY))} onToday={() => goWeek(toDate(today))} />
            <CalendarWeek week={shown} today={today} events={events} running={running} />
          </div>
          {footer && <FooterStrip start={footer.start} end={footer.end} />}
        </>
      )}
    </div>
  )
}
