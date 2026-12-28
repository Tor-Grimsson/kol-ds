import { C, screen } from '@kolkrabbi/kol-terminal/screen'

export { C, screen }

const TICKS = '▁▂▃▄▅▆▇█'

/** A sparkline of the last `width` values. */
export function spark(values, width) {
  const v = values.slice(-width)
  if (!v.length) return ''
  const lo = Math.min(...v), hi = Math.max(...v)
  return v.map((x) => TICKS[hi === lo ? 0 : Math.round(((x - lo) / (hi - lo)) * 7)]).join('')
}

/** How long ago a time in ms was: 12s, 4m, 3h, 2d. */
export function ago(ms, now = Date.now()) {
  const s = Math.max(0, (now - ms) / 1000)
  return s < 60 ? `${Math.floor(s)}s` : s < 3600 ? `${Math.floor(s / 60)}m` : s < 86400 ? `${Math.floor(s / 3600)}h` : `${Math.floor(s / 86400)}d`
}

/** The week's change against the week before: '+12%', '-3%', or 'new'. */
export function change(week = {}) {
  const before = week.before || 0
  if (!before) return 'new'
  const p = Math.round((((week.visitors || 0) - before) / before) * 100)
  return `${p >= 0 ? '+' : ''}${p}%`
}

/**
 * The one screen an older feed has numbers for.
 * @param {object} o
 * @param {number} o.W  columns
 * @param {number} o.H  rows
 * @param {object|null} o.data  the last reading
 * @param {Array<{today: number, live: number}>} o.history  every reading kept
 * @param {string} o.err  'offline: …' when the last fetch failed
 * @param {string} [o.note]  said beside the time
 * @param {string[]} o.banner  the name as ANSI lines, already no wider than W; drawn under the status line when the rows allow
 * @param {string} o.host  the feed's host
 * @param {number} o.every  seconds between refreshes
 * @param {Date} [o.now]
 * @returns {string}
 */
export function frame({ W, H, data, history, err, note = '', banner, host, every, now = new Date() }) {
  const s = screen(W, H)
  const fits = banner.length > 0 && H >= banner.length + 19
  const head = 1 + (fits ? banner.length : 0)
  s.put(0, 1, 'pulse', `${C.y};${C.bold}`)
  s.put(0, 8, host, C.dim)
  const stamp = now.toTimeString().slice(0, 8) + (err || note ? `  ${err || note}` : '')
  s.put(0, Math.max(0, W - stamp.length - 1), stamp, err ? C.r : C.dim)
  if (fits) banner.forEach((l, i) => s.raw(1 + i, 0, l))
  if (!data) { s.put(head + 1, 1, 'waiting for the first answer…'); return s.toString() }

  const wk = data.week || {}
  const ch = change(wk)
  let top = head + 1
  s.box(top, 0, 6, W, 'now')
  const col = Math.max(14, Math.floor((W - 4) / 4))
  ;[['today', data.today ?? 0, C.y], ['live', data.live ?? 0, C.g], ['this week', wk.visitors ?? 0, C.b]].forEach(([label, n, c], i) => {
    s.put(top + 2, 2 + i * col, String(n), `${c};${C.bold}`)
    s.put(top + 3, 2 + i * col, label, C.dim)
  })
  s.put(top + 2, 2 + 3 * col, ch, `${ch.startsWith('+') || ch === 'new' ? C.g : C.r};${C.bold}`)
  s.put(top + 3, 2 + 3 * col, `vs ${wk.before ?? 0} the week before`, C.dim, W - 3 - 3 * col)

  let y = top + 6
  s.box(y, 0, 4, W, `today and live, ${history.length} reading${history.length === 1 ? '' : 's'}`)
  s.put(y + 1, 2, spark(history.map((h) => h.today), W - 4), C.y)
  s.put(y + 2, 2, spark(history.map((h) => h.live), W - 4), C.g)

  y += 4
  const rest = H - y - 1
  const apps = [...(data.apps || [])].sort((a, b) => b.visitors - a.visitors)
  const left = W < 90 ? W : Math.floor(W / 2)
  s.box(y, 0, rest, left, 'this week by app')
  const most = Math.max(1, ...apps.map((a) => a.visitors))
  const nameW = Math.max(4, ...apps.map((a) => a.label.length)) + 1
  const barW = Math.max(4, left - nameW - 12)
  apps.slice(0, Math.max(0, rest - 2)).forEach((a, i) => {
    const n = Math.round((a.visitors / most) * barW)
    s.put(y + 1 + i, 2, a.label.padEnd(nameW), '', left - 3)
    s.put(y + 1 + i, 2 + nameW, '█'.repeat(n), C.b, left - 3 - nameW)
    s.put(y + 1 + i, 3 + nameW + n, String(a.visitors), C.bold, left - 4 - nameW - n)
  })
  if (W >= 90) {
    s.box(y, left, rest, W - left, 'deploys')
    ;(data.deploys || []).slice(0, Math.max(0, rest - 2)).forEach((d, i) => {
      const st = d.state || '?'
      s.put(y + 1 + i, left + 2, '●', st === 'READY' ? C.g : st === 'ERROR' || st === 'CANCELED' ? C.r : C.y)
      s.put(y + 1 + i, left + 4, (d.project || '').replace('kol-', '').slice(0, 14).padEnd(14))
      s.put(y + 1 + i, left + 19, (d.source || '').slice(0, 10).padEnd(10), C.dim)
      s.put(y + 1 + i, left + 30, ago(d.created || 0, now.getTime()).padStart(4), C.dim)
    })
  }
  s.put(H - 1, 1, 'q', C.bold); s.put(H - 1, 3, 'quit', C.dim)
  s.put(H - 1, 9, 'r', C.bold); s.put(H - 1, 11, 'refresh', C.dim)
  s.put(H - 1, 20, `every ${every}s`, C.dim)
  return s.toString()
}
