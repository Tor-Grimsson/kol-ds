import Schedule from './Schedule.jsx'

/**
 * CalendarWeek — A week as seven day columns, with what runs through it under them.
 *
 * @param {string|Date} week                                   any day of the week to show
 * @param {string|Date} [today]                                the day drawn lit
 * @param {Array}       [events=[]]                            `[{ date, label, time? }]`, each under its day
 * @param {ReactNode}   [empty]                                the line shown when the week has no events
 * @param {Array}       [running=[]]                           `[{ label, meta?, range? }]`, the longer things that span the week
 * @param {string}      [runningLabel='Running this week']     the words over `running`
 * @param {string[]}    [weekdays]                             the words over the columns, Mon to Sun
 * @param {Function}    [onSelect]                             `(date) => void`; set, every day is a button
 * @param {string}      [className]                            extra classes
 */
export default function CalendarWeek({ week, today, events = [], empty, running = [], runningLabel = 'Running this week', weekdays, onSelect, className = '' }) {
  return <Schedule views={['week']} view="week" className={className} date={week} today={today} events={events} empty={empty} running={running} runningLabel={runningLabel} weekdays={weekdays} onSelect={onSelect} />
}
