
export const toDate = (d) => {
  if (d instanceof Date) return new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const [y, m, day] = String(d).split('-').map(Number)
  return new Date(y, (m || 1) - 1, day || 1)
}

export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)

export const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

/** Monday of the week holding `d` */
export const weekStart = (d) => addDays(d, -((d.getDay() + 6) % 7))

/** whole days from a to b */
export const daysBetween = (a, b) => Math.round((b - a) / 86400000)

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** `HH:MM` → hours as a number */
export const toHours = (t) => { const [h, m = 0] = String(t).split(':').map(Number); return h + m / 60 }

const CLOCK = /^\d{1,2}:\d{2}$/
const splitWhen = (v) => {
  if (v == null || v === '') return [null, null]
  if (v instanceof Date) return [v, null]
  const s = String(v)
  if (CLOCK.test(s)) return [null, s]
  const [d, t] = s.split(/[T ]/)
  return [d, t ? t.slice(0, 5) : null]
}

/** What a pressable event is called: its label and its day */
export const eventName = (label, d) => `${label}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`

/** One event as the views read it. `source` is the event as the caller gave it */
export const readEvent = (e, day) => {
  const [sd, st] = splitWhen(e.start ?? e.date)
  const [ed, et] = splitWhen(e.end)
  const first = sd ? toDate(sd) : day
  const last = ed ? toDate(ed) : first
  const from = st ?? (CLOCK.test(e.time ?? '') ? e.time : null)
  return { ...e, source: e, first, last, from, to: et, long: last > first }
}
