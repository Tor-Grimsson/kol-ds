import { addDays, daysBetween } from '../../utilities/calendarDates.js'

/** What runs through the `count` days from `start`, each with its first and last column and the lane it lies in */
export const barsIn = (events, start, count) => {
  const end = addDays(start, count - 1)
  const ends = []
  const bars = events.filter((e) => e.first <= end && e.last >= start).map((e) => {
    const a = Math.max(0, daysBetween(start, e.first))
    const b = Math.min(count - 1, daysBetween(start, e.last))
    let lane = ends.findIndex((x) => x < a)
    if (lane < 0) lane = ends.length
    ends[lane] = b
    return { label: e.label, a, b, lane }
  })
  return { bars, lanes: ends.length }
}

/** The hours of one day: things that overlap stand side by side */
export const sideBySide = (events) => {
  const out = []
  let group = []
  let until = -1
  const close = () => {
    const ends = []
    for (const e of group) {
      e.lane = ends.findIndex((x) => x <= e.from)
      if (e.lane < 0) e.lane = ends.length
      ends[e.lane] = e.to
    }
    for (const e of group) out.push({ ...e, lanes: ends.length })
    group = []
  }
  for (const e of [...events].sort((x, y) => x.from - y.from || y.to - x.to)) {
    if (e.from >= until) close()
    group.push({ ...e })
    until = Math.max(group.length === 1 ? -1 : until, e.to)
  }
  close()
  return out
}
