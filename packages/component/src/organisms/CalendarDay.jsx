import Schedule from './Schedule.jsx'

/**
 * CalendarDay — One day: what lasts all of it, then its hours.
 *
 * @param {Array}  [allDay=[]]               `[{ label }]`, the things that last the whole day
 * @param {Array}  [events=[]]               `[{ start, end, label }]`, times as `HH:MM`
 * @param {number} [from=7]                  the first hour shown
 * @param {number} [to=19]                   the last hour shown
 * @param {string} [now]                     `HH:MM`, a line across the hours at this time
 * @param {string} [nowLabel='Today']        the word over the line
 * @param {string} [allDayLabel='All day']   the words before the all-day lane
 * @param {string} [className]               extra classes
 */
export default function CalendarDay({ allDay = [], events = [], from = 7, to = 19, now, nowLabel = 'Today', allDayLabel = 'All day', className = '' }) {
  return <Schedule views={['day']} view="day" className={className} from={from} to={to} now={now} nowLabel={nowLabel} allDayLabel={allDayLabel}
    events={[...allDay.map((a) => ({ label: a.label })), ...events.map((e) => ({ label: e.label, start: e.start, end: e.end }))]} />
}
