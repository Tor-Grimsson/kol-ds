import Schedule from './Schedule.jsx'

/**
 * CalendarMonth — A month as a grid of weeks, with the events that run across them.
 *
 * @param {string|Date} month         any day of the month to show, `2026-11` or `2026-11-03`
 * @param {string|Date} [today]       the day drawn lit
 * @param {Array}       [events=[]]   `[{ start, end?, label }]`, dates as `YYYY-MM-DD`; `end` is the last day, `start` when left out
 * @param {string[]}    [weekdays]    the words over the columns, Mon to Sun
 * @param {Function}    [onSelect]    `(date) => void`; set, every day is a button
 * @param {string}      [className]   extra classes
 */
export default function CalendarMonth({ month, today, events = [], weekdays, onSelect, className = '' }) {
  return <Schedule views={['month']} view="month" className={className} date={month} today={today} events={events} weekdays={weekdays} onSelect={onSelect} />
}
