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
    return { label: e.label, a, b, lane, first: e.first, source: e.source }
  })
  return { bars, lanes: ends.length }
}

/** The bars in date order, the order Tab reaches them */
export const byDate = (bars) => [...bars].sort((x, y) => x.first - y.first)

/** A pressable event bar: the ring inside it, a step up on hover. The bar has a ground of its own, so the hover is a class */
export const PRESS_BAR = '[--kol-press-focus-offset:-2px] hover:bg-(--kol-schedule-event-hover)'
/** A pressable row on the card: the ring inside it, the field's hover */
export const PRESS_ROW = '[--kol-press-focus-offset:-2px] [--kol-press-hover-bg:var(--kol-ui-field-hover)]'
/** A pressable row that is a field: the ring inside it, the field's hover as a class */
export const PRESS_FIELD = '[--kol-press-focus-offset:-2px] hover:bg-(--kol-ui-field-hover)'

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
