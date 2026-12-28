import { C, screen } from '@kolkrabbi/kol-terminal/screen'
import { widthOf } from './charts.js'
import { COMPARES, RANGES, VIEWS, layoutOf } from './views.js'

export const COLOURS = ['terminal', 'one', 'none']
const NARROWEST = 38
const TIMED = ['overview', 'traffic', 'audience', 'apps']

/** A frame in one of the colour sets: the terminal's own, one colour, or none (bold and the lit row stay). */
export function tint(text, colours) {
  if (colours === 'terminal') return text
  return text.replace(/\x1b\[([0-9;]+)m/g, (_, codes) => {
    const kept = codes.replace(/38;5;\d+/g, colours === 'one' ? '33' : '').split(';').map((c) => (/^(3[1-6]|9[1-6])$/.test(c) ? (colours === 'one' ? '33' : '') : c === '90' && colours === 'none' ? '' : c)).filter(Boolean)
    return kept.length ? `\x1b[${kept.join(';')}m` : ''
  })
}

/**
 * The rows of boxes that fit, with their heights: rows go from the end, and the lit box is always among them.
 * @param {Array<{min: number, grow: number, max?: number, boxes: object[]}>} rows
 * @param {number} W
 * @param {number} H
 * @param {string} lit
 */
export function place(rows, W, H, lit) {
  const across = Math.max(1, Math.floor(W / NARROWEST))
  const all = rows.flatMap((r) => Array.from({ length: Math.ceil(r.boxes.length / across) }, (_, i) => ({ ...r, boxes: r.boxes.slice(i * across, (i + 1) * across) })))
  const from = (first) => {
    const out = []
    let left = H
    for (const r of all.slice(first)) {
      if (r.min > left && out.length) break
      out.push({ ...r, h: Math.min(r.min, left) })
      left -= r.min
      if (left <= 0) break
    }
    return out
  }
  let first = 0, shown = from(0)
  while (lit && first < all.length - 1 && !shown.some((r) => r.boxes.some((b) => b.id === lit))) shown = from(++first)
  let left = H - shown.reduce((n, r) => n + r.h, 0)
  while (left > 0) {
    const open = shown.filter((r) => r.grow && r.h < (r.max ?? Infinity))
    if (!open.length) break
    open.sort((a, b) => a.h / a.grow - b.h / b.grow)[0].h++
    left--
  }
  let y = 0
  return shown.flatMap((r) => {
    const at = r.boxes.map((box, i) => ({ box, y, h: r.h, x: Math.floor((i * W) / r.boxes.length), w: Math.floor(((i + 1) * W) / r.boxes.length) - Math.floor((i * W) / r.boxes.length) }))
    y += r.h
    return at
  })
}

/**
 * One frame of a view, with what a click on it does.
 * @param {object} o
 * @param {number} o.W
 * @param {number} o.H
 * @param {object} o.st  the program's state
 * @param {object|null} o.data  the view's answer
 * @param {string} o.err
 * @param {boolean} o.busy  a reading is on its way
 * @param {string[]} o.banner
 * @param {string} o.host
 * @param {Array<object>} o.keys
 * @param {Date} [o.now]
 * @returns {{ text: string, hots: object[], boxes: object[], lists: object, lit: string|null }}
 */
export function frameOf({ W, H, st, data, err, busy, banner, host, keys, now = new Date() }) {
  const s = screen(W, H), hots = [], lists = {}
  const hot = (y, x, h, w, act) => hots.push({ y, x, h, w, act })
  const word = (y, x, text, ink, act) => {
    const w = widthOf(text)
    if (x + w > W) return x
    s.put(y, x, text, ink, w)
    if (act) hot(y, x, 1, w, act)
    return x + w
  }
  s.put(0, 1, 'pulse', `${C.y};${C.bold}`)
  const stamp = now.toTimeString().slice(0, 8), said = err || (busy ? 'reading' : '')
  const right = Math.max(7, W - stamp.length - 1)
  s.put(0, right, stamp, C.dim, W - right)
  const room = right - 8
  const saidW = Math.min(widthOf(said), Math.max(0, room - 2))
  if (saidW > 0) s.put(0, right - saidW - 2, said, err ? C.r : C.dim, saidW)
  s.put(0, 8, host, C.dim, Math.max(0, room - saidW - 3))

  const names = VIEWS.reduce((n, v) => n + v.label.length + 4, 0) <= W
  let x = 1
  VIEWS.forEach((v, i) => {
    const on = v.id === st.view, text = names || on ? `${i + 1} ${v.label}` : ` ${i + 1} `
    x = word(1, x, text, on ? `${C.y};${C.bold}` : C.dim, { do: 'view', id: v.id }) + (names ? 2 : 1)
  })

  x = 1
  if (TIMED.includes(st.view)) {
    const wide = W >= 76
    for (const r of RANGES) if (wide || r.id === st.range) x = word(2, x, r.label, r.id === st.range ? C.bold : C.dim, { do: 'range', id: wide ? r.id : null }) + 1
    x = word(2, x + 1, COMPARES.find((c) => c.id === (data?.compare === 'none' ? 'none' : st.compare)).label, C.dim, { do: 'compare' }) + 2
  }
  if (st.app && st.view !== 'studio') x = word(2, x, `${data?.app?.label ?? st.app} ×`, C.y, { do: 'app', id: st.app }) + 2
  if (st.view !== 'studio' && st.view !== 'deploys') for (const f of st.filters) x = word(2, x, `${f.label} ×`, C.y, { do: 'filter', key: f.key, value: f.value }) + 2

  let boxes = [], lit = null, y0 = 3
  const foot = H - 1
  if (st.help) {
    const list = keys.filter((k) => k.about), half = W >= 100 ? Math.ceil(list.length / 2) : list.length
    s.box(y0, 0, foot - y0, W, 'keys', { line: C.y })
    list.forEach((k, i) => {
      const cx = 3 + Math.floor(i / half) * Math.floor(W / 2), cy = y0 + 2 + (i % half)
      if (cy >= foot - 1) return
      s.put(cy, cx, k.label, C.bold, 12)
      s.put(cy, cx + 13, k.about, C.dim, Math.min(W - cx - 15, half < list.length ? Math.floor(W / 2) - 16 : W))
    })
    hot(y0, 0, foot - y0, W, { do: 'help' })
  } else if (!data) s.put(y0 + 1, 1, err ? 'No numbers to show.' : 'Reading the feed.', C.dim)
  else {
    const rows = layoutOf(data, st, W, now.getTime())
    boxes = rows.flatMap((r) => r.boxes)
    lit = (boxes.find((b) => b.id === st.box) ?? boxes.find((b) => b.kind) ?? boxes[0]).id
    const need = rows.reduce((n, r) => n + r.min, 0)
    if (st.view === 'overview' && !st.zoom && banner.length && W >= NARROWEST * 3 && foot - y0 - banner.length >= need) { banner.forEach((l, i) => s.raw(y0 + i, 0, l)); y0 += banner.length }
    const shown = st.zoom ? [{ box: boxes.find((b) => b.id === lit), y: 0, x: 0, h: foot - y0, w: W }] : place(rows, W, foot - y0, st.box)
    for (const { box, ...p } of shown) {
      const at = { ...p, y: p.y + y0 }, on = box.id === lit
      s.box(at.y, at.x, at.h, at.w, box.title, { line: on ? C.y : C.dim, ink: on ? `${C.y};${C.bold}` : C.bold })
      hot(at.y, at.x, at.h, at.w, { do: 'focus', box: box.id })
      let tx = at.x + 5 + widthOf(box.title)
      const end = at.x + at.w - 2
      const tabs = box.tabs ?? [], whole = tabs.reduce((n, t) => n + t.length + 2, 0) <= end - tx
      tabs.forEach((t, i) => {
        const text = ` ${t} `
        if ((!whole && i !== box.tab) || tx + text.length > end) return
        s.put(at.y, tx, text, i === box.tab ? C.bold : C.dim, text.length)
        hot(at.y, tx, 1, text.length, { do: 'tab', box: box.id, at: whole ? i : (i + 1) % tabs.length })
        tx += text.length
      })
      if (box.note && widthOf(box.note) + 2 <= end - tx) s.put(at.y, end - widthOf(box.note) - 2, ` ${box.note} `, C.y, end - tx + 2)
      box.draw(s, at, { lit: on, sel: st.sel[box.id] ?? 0, find: on ? st.find : '', hot, set: (l) => { lists[box.id] = l } })
    }
  }

  if (st.typing) s.put(foot, 1, `/${st.find}█`, C.y)
  else {
    x = 1
    if (st.find) x = word(foot, x, `/${st.find} ×`, C.y, { do: 'key', key: 'esc' }) + 2
    const ways = keys.filter((k) => k.foot)
    for (const k of [...ways.slice(-2), ...ways.slice(0, -2)]) {
      if (x + widthOf(k.label) + widthOf(k.foot) + 1 > W - 1) break
      hot(foot, x, 1, widthOf(k.label) + widthOf(k.foot) + 1, { do: 'key', key: k.key })
      x = word(foot, x, k.label, C.bold) + 1
      x = word(foot, x, k.foot, C.dim) + 2
    }
  }
  return { text: tint(s.toString(), st.colours), hots, boxes, lists, lit }
}
