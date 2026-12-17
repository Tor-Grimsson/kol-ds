import Schedule from './Schedule.jsx'

/**
 * CalendarTimeline — A year on one line per phase, each a bar from its start to its end.
 *
 * @param {number}      [year]            the year shown; unset, the year of `today`, else this year
 * @param {Array}       rows              `[{ label, start, end?, emphasis? }]`, dates as `YYYY-MM-DD`; `emphasis` draws the row as the whole span
 * @param {string|Date} [today]           a line down the rows on this day
 * @param {string}      [label='Phase']   the words over the names
 * @param {string[]}    [months]          the words over the months, Jan to Dec
 * @param {string}      [className]       extra classes
 */
export default function CalendarTimeline({ year, rows = [], today, label = 'Phase', months, className = '' }) {
  return <Schedule views={['timeline']} view="timeline" className={className} date={year != null ? `${year}-01-01` : today} today={today} events={rows} label={label} months={months} />
}
