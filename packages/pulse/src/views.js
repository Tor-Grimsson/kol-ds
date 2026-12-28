import { C, fit } from '@kolkrabbi/kol-terminal/screen'
import { bar, calendar, heat, map, plot, trend, widthOf } from './charts.js'
import { ago } from './draw.js'

export const VIEWS = [
  { id: 'overview', label: 'Overview' }, { id: 'traffic', label: 'Traffic' }, { id: 'audience', label: 'Audience' }, { id: 'apps', label: 'Apps' },
  { id: 'deploys', label: 'Deploys' }, { id: 'studio', label: 'Studio' }, { id: 'live', label: 'Live' },
]
export const RANGES = [
  { id: 'day', label: 'Today' }, { id: '24h', label: '24h' }, { id: '7d', label: '7d' }, { id: '28d', label: '28d' }, { id: '91d', label: '91d' }, { id: '12mo', label: '12mo' }, { id: 'all', label: 'All' },
]
export const COMPARES = [{ id: 'previous', label: 'vs the period before' }, { id: 'year', label: 'vs a year earlier' }, { id: 'none', label: 'no comparison' }]

const num = (n) => {
  const a = Math.abs(n ?? 0)
  if (a >= 1e6) return `${+(n / 1e6).toFixed(1)}M`
  if (a >= 1e5) return `${Math.round(n / 1e3)}k`
  if (a >= 1e4) return `${+(n / 1e3).toFixed(1)}k`
  return String(Math.round((n ?? 0) * 100) / 100)
}
const time = (s) => { const n = Math.round(s || 0); return n >= 3600 ? `${Math.floor(n / 3600)}h ${Math.floor((n % 3600) / 60)}m` : n >= 60 ? `${Math.floor(n / 60)}m ${String(n % 60).padStart(2, '0')}s` : `${n}s` }
const percent = (n) => `${Math.round(n)}%`
const size = (b) => { const i = b > 0 ? Math.min(4, Math.floor(Math.log(b) / Math.log(1000))) : 0; return `${+(b / 1000 ** i).toFixed(i > 2 ? 1 : 0)} ${['B', 'KB', 'MB', 'GB', 'TB'][i]}` }

export const METRICS = [
  { id: 'visitors', label: 'visitors', format: num }, { id: 'visits', label: 'visits', format: num }, { id: 'pageviews', label: 'pageviews', format: num },
  { id: 'vpv', label: 'views a visit', format: num }, { id: 'bounce', label: 'bounce', format: percent, less: true }, { id: 'duration', label: 'visit time', format: time },
]
const metricOf = (id) => METRICS.find((m) => m.id === id) ?? METRICS[0]

/** The change from one number to another, as text and as good (1), bad (-1) or neither (0). */
export function changeOf(now, before, less = false) {
  if (before == null) return ['', 0]
  if (!before) return now ? ['new', 1] : ['', 0]
  const p = Math.round(((now - before) / before) * 100)
  return [p > 999 ? '>999%' : `${p > 0 ? '+' : ''}${p}%`, p === 0 ? 0 : (p > 0) !== less ? 1 : -1]
}
const inkOf = (good) => (good > 0 ? C.g : good < 0 ? C.r : C.dim)

const D = (t) => new Date(t)
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const dayOf = (t) => `${D(t).getUTCDate()} ${MONTHS[D(t).getUTCMonth()]}`
const clock = (t) => `${String(D(t).getUTCHours()).padStart(2, '0')}:${String(D(t).getUTCMinutes()).padStart(2, '0')}`
const tickOf = (t, unit) => (unit === 'month' ? `${MONTHS[D(t).getUTCMonth()]} ${String(D(t).getUTCFullYear()).slice(2)}` : unit === 'hour' || unit === 'minute' ? clock(t) : dayOf(t))
const longOf = (t, unit) => (unit === 'month' ? tickOf(t, unit) : unit === 'week' ? `week of ${dayOf(t)}` : unit === 'day' ? `${WEEKDAYS[D(t).getUTCDay()]} ${dayOf(t)}` : `${dayOf(t)} ${clock(t)}`)

const inner = (at) => ({ y: at.y + 1, x: at.x + 2, h: at.h - 2, w: at.w - 4 })

/**
 * A list as a box: a name, a bar, and columns of figures. The lit row is kept in view.
 * @param {object} o
 * @param {string} o.id
 * @param {string} o.title
 * @param {object[]} o.rows  `{ key, label, n, before, … }`
 * @param {object[]} [o.cols]  `{ name, of(row), ink(row), room }`; `room` is the box width it needs
 * @param {function} [o.spot]  `(row) => ink` of the dot its name starts with
 * @param {function} [o.pick]  `(row) => action`, what Enter does
 */
function listBox({ id, title, tabs, tab, rows, total = rows.length, cols = [], pick, on, bars = true, spot, format = num, change = true, empty = 'Nothing in this period', extra }) {
  return {
    id, title, tabs, tab, rows, total, pick, kind: 'list',
    draw(s, at, { lit, sel = 0, find = '', hot, set }) {
      const q = find.toLowerCase()
      const shown = q ? rows.filter((r) => r.label.toLowerCase().includes(q)) : rows
      const b = inner(at)
      let top = 0
      if (extra && at.h >= extra.min && at.w >= 44) { top = Math.min(Math.floor(b.h * 0.6), Math.ceil(b.w / 4.56)); extra.draw(s, { ...b, h: top }) }
      const room = b.h - top, y0 = b.y + top
      if (!shown.length) { s.put(y0, b.x, q ? `Nothing with “${find}”` : empty, C.dim, b.w); set?.({ shown, from: 0, room }); return }
      const cur = Math.max(0, Math.min(sel, shown.length - 1)), from = Math.max(0, cur - room + 1)
      const most = Math.max(1, ...shown.map((r) => r.n ?? 0))
      const figures = [
        ...cols.filter((c) => at.w >= (c.room ?? 0)),
        ...(change && rows.some((r) => r.before != null) && at.w >= 34 ? [{ of: (r) => changeOf(r.n, r.before)[0], ink: (r) => inkOf(changeOf(r.n, r.before)[1]), last: true }] : []),
      ]
      const wide = figures.map((c) => Math.max(...shown.slice(from, from + room).map((r) => widthOf(c.of(r))), 0))
      const nW = bars ? Math.max(...shown.slice(from, from + room).map((r) => format(r.n).length)) : 0
      const right = wide.reduce((a, w) => a + w + 2, 0) + (bars ? nW + 1 : 0)
      const left = b.w - right, longest = Math.max(...shown.slice(from, from + room).map((r) => widthOf(r.label)))
      const barW = bars && (left > 24 || left - longest >= 10) ? Math.max(8, Math.min(left - longest - 2, Math.floor(left * 0.6)), Math.floor(left * 0.3)) : 0
      const nameW = Math.max(4, left - (barW ? barW + 1 : 0) - 1)
      shown.slice(from, from + room).forEach((r, i) => {
        const y = y0 + i, chosen = lit && from + i === cur, is = on?.(r)
        const mark = chosen ? C.lit : ''
        if (chosen) s.put(y, b.x - 1, ' '.repeat(b.w + 2), mark, b.w + 2)
        s.put(y, b.x, fit((is ? '> ' : '') + r.label, nameW), mark || (is ? `${C.y};${C.bold}` : r.ink ?? ''), nameW)
        if (spot && !chosen) s.put(y, b.x, '●', spot(r), 1)
        let x = b.x + nameW + 1
        if (barW) { s.put(y, x, bar((r.n ?? 0) / most, barW), C.b, barW); x += barW + 1 }
        figures.filter((c) => !c.last).forEach((c, k) => { s.put(y, x, fit(c.of(r), wide[k], true), mark || (c.ink?.(r) ?? C.dim), wide[k]); x += wide[k] + 2 })
        if (bars) { s.put(y, x, fit(format(r.n), nW, true), mark || C.bold, nW); x += nW + 1 }
        const last = figures.findIndex((c) => c.last)
        if (last >= 0) s.put(y, x, fit(figures[last].of(r), wide[last] + 1, true), mark || figures[last].ink(r), wide[last] + 1)
        hot?.(y, at.x + 1, 1, at.w - 2, { do: 'row', box: id, row: shown.indexOf(r) })
      })
      set?.({ shown, from, room })
      if (shown.length > room) s.put(at.y + at.h - 1, at.x + 2, ` ${from + 1} to ${Math.min(shown.length, from + room)} of ${q ? shown.length : total} `, C.dim, at.w - 4)
    },
  }
}

const numbersBox = (stats, live, metric) => ({
  id: 'numbers', title: 'now', kind: 'numbers',
  side: (n) => ({ do: 'metric', id: METRICS[(METRICS.findIndex((m) => m.id === metric) + n + METRICS.length) % METRICS.length].id }),
  draw(s, at, { lit, hot }) {
    const b = inner(at), items = [...METRICS.map((m) => ({ ...m, now: stats.now[m.id], before: stats.before?.[m.id] ?? null })), { id: 'live', label: 'on now', now: live, before: null, format: num }]
    const per = b.w >= 98 ? 7 : b.w >= 56 ? 4 : b.w >= 40 ? 3 : 2, col = Math.floor(b.w / per)
    items.forEach((m, i) => {
      const y = b.y + Math.floor(i / per) * 3, x = b.x + (i % per) * col
      if (y + 1 >= b.y + b.h) return
      const chosen = m.id === metric, [text, good] = changeOf(m.now, m.before, m.less)
      s.put(y, x, m.format(m.now), `${m.id === 'live' ? C.g : chosen ? C.y : C.b};${C.bold}`, col - 1)
      if (text) s.put(y, x + widthOf(m.format(m.now)) + 1, text, inkOf(good), col - widthOf(m.format(m.now)) - 2)
      s.put(y + 1, x, (chosen ? '> ' : '') + m.label, chosen ? (lit ? C.lit : C.y) : C.dim, col - 1)
      if (m.id !== 'live') hot(y, x, 2, col, { do: 'metric', id: m.id })
    })
  },
})

const chartBox = (chart, metric, cursor) => {
  const m = metricOf(metric), n = chart.now.length
  const read = cursor == null ? '' : `${longOf(chart.t[cursor], chart.unit)}: ${m.format(chart.now[cursor])}${chart.before?.[cursor] != null ? `, ${m.format(chart.before[cursor])} before` : ''}`
  return {
    id: 'chart', title: `${m.label} by ${chart.unit}`, note: read, kind: 'chart',
    side: (d) => ({ do: 'cursor', at: cursor == null ? (d < 0 ? n - 1 : 0) : Math.max(0, Math.min(n - 1, cursor + d)) }),
    draw(s, at, { hot }) {
      const b = inner(at)
      const got = plot(s, b, { now: chart.now, before: chart.before, ticks: chart.t.map((t) => tickOf(t, chart.unit)), format: m.format, cursor })
      if (got) for (let c = 0; c < got.cols; c++) hot(b.y, b.x + got.left + c, b.h, 1, { do: 'cursor', at: Math.round((c / Math.max(1, got.cols - 1)) * (n - 1)) })
    },
  }
}

const dot = (state) => (state === 'READY' ? C.g : state === 'ERROR' || state === 'CANCELED' ? C.r : C.y)
const STATE = { READY: 'ready', ERROR: 'failed', CANCELED: 'cancelled', BUILDING: 'building', QUEUED: 'queued' }
const deployList = (deploys, now, o = {}) => listBox({
  id: 'deploys', title: 'deploys', bars: false, spot: (r) => dot(r.d.state), change: false, empty: 'No deploys',
  rows: deploys.map((d) => ({ key: d.id, label: `● ${d.project.replace(/^kol-/, '')}`, project: d.project, d })),
  cols: [
    { of: (r) => String(r.d.source || '').split('\n')[0].slice(0, 24), room: 40 },
    { of: (r) => (r.d.duration ? time(r.d.duration) : ''), room: 60 },
    { of: (r) => STATE[r.d.state] ?? String(r.d.state).toLowerCase(), ink: (r) => dot(r.d.state) },
    { of: (r) => ago(r.d.created, now) },
  ],
  ...o,
})
const filterOn = (key, st) => (r) => st.filters.some((f) => f.key === key && f.value === r.key)
const byFilter = (key) => (r) => ({ do: 'filter', key, value: r.key, label: r.label })

const appList = (d, st, o = {}) => listBox({
  id: 'apps', title: 'apps', rows: d.apps.map((a) => ({ ...a, key: a.id })), on: (r) => st.app === r.key, pick: (r) => ({ do: 'app', id: r.key }), empty: 'No visitors in this period', ...o,
})

const AUDIENCE = [
  { id: 'pages', title: 'pages', tabs: [['path', 'Top', 'path'], ['entry', 'Entry'], ['exit', 'Exit']] },
  { id: 'sources', title: 'sources', tabs: [['referrer', 'Sites', 'referrer'], ['channel', 'Channels'], ['utm', 'Campaigns']] },
  { id: 'places', title: 'places', tabs: [['country', 'Countries', 'country'], ['region', 'Regions', 'region'], ['city', 'Cities', 'city']] },
  { id: 'devices', title: 'devices', tabs: [['browser', 'Browsers', 'browser'], ['os', 'Systems', 'os'], ['device', 'Devices', 'device'], ['language', 'Languages'], ['screen', 'Screens']] },
]
const audienceBox = (box, d, st) => {
  const tab = (st.tabs[box.id] ?? 0) % box.tabs.length, [type, , key] = box.tabs[tab], list = d.lists[type] ?? { rows: [], total: 0 }
  const visits = type === 'country' && Object.fromEntries(list.rows.map((r) => [r.key, r.n]))
  return listBox({
    id: box.id, title: box.title, tabs: box.tabs.map((t) => t[1]), tab, rows: list.rows, total: list.total,
    pick: key && byFilter(key), on: key && filterOn(key, st),
    empty: type === 'utm' ? 'No campaign links in this period' : undefined,
    cols: box.id === 'pages' ? [{ of: (r) => (r.views == null ? '' : `${num(r.views)} views`), room: 76 }, { of: (r) => (r.bounce == null ? '' : `${r.bounce}% bounce`), room: 88 }, { of: (r) => (r.time == null ? '' : time(r.time)), room: 100 }] : [],
    extra: visits && { min: 14, draw: (s, at) => map(s, at, visits, { hot: st.filters.find((f) => f.key === 'country')?.value }) },
  })
}

const datesOfAppLine = ({ period: { start }, unit, apps }) => (apps[0]?.line ?? []).map((_, i) => {
  if (unit === 'month') return Date.UTC(D(start).getUTCFullYear(), D(start).getUTCMonth() + i, 1)
  const step = unit === 'hour' ? 3600000 : 86400000
  return Math.floor(start / step) * step + i * step
})
const some = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

/**
 * A view's rows of boxes, the most important first: `{ min, grow, boxes }`.
 * @param {object} d  the feed's answer
 * @param {object} st  the program's state
 * @param {number} W  the window's columns
 */
export function layoutOf(d, st, W, now) {
  const numbers = () => ({ min: W - 4 >= 98 ? 4 : W - 4 >= 56 ? 7 : W - 4 >= 40 ? 10 : 13, grow: 0, boxes: [numbersBox(d.stats, d.live, st.metric)] })
  if (d.view === 'overview') return [
    numbers(), { min: 8, grow: 3, boxes: [chartBox(d.chart, st.metric, st.cursor)] },
    { min: 6, grow: 2, boxes: [appList(d, st), listBox({ id: 'referrers', title: 'sources', rows: d.sources.rows, total: d.sources.total, pick: byFilter('referrer'), on: filterOn('referrer', st) }), deployList(d.deploys, now)] },
  ]
  if (d.view === 'traffic') return [
    numbers(), { min: 9, grow: 3, boxes: [chartBox(d.chart, st.metric, st.cursor)] },
    ...(d.week ? [{ min: 10, grow: 1, max: 17, boxes: [{ id: 'week', title: 'visits by weekday and hour', draw: (s, at) => heat(s, inner(at), d.week) }] }] : []),
  ]
  if (d.view === 'audience') return [{ min: 8, grow: 1, boxes: AUDIENCE.slice(0, 2).map((b) => audienceBox(b, d, st)) }, { min: 8, grow: 1.6, boxes: AUDIENCE.slice(2).map((b) => audienceBox(b, d, st)) }]
  if (d.view === 'apps') {
    const lit = d.apps[Math.min(st.sel.apps ?? 0, d.apps.length - 1)], t = datesOfAppLine(d)
    return [{ min: 6, grow: 1, max: d.apps.length + 2, boxes: [appList(d, st, {
    cols: [{ of: (r) => trend(r.line ?? [], W >= 120 ? 28 : 14), ink: () => C.y, room: 50 }, { of: (r) => `${num(r.visits)} visits`, room: 84 }, { of: (r) => `${num(r.pageviews)} views`, room: 96 }],
    })] }, ...(lit ? [{ min: 8, grow: 1, boxes: [{ id: 'line', title: `${lit.label}, visitors by ${d.unit}`, draw: (s, at) => plot(s, inner(at), { now: lit.line, ticks: t.map((x) => tickOf(x, d.unit)), ink: C.y }) }] }] : [])]
  }
  if (d.view === 'deploys') {
    const failed = (x) => x.state === 'ERROR' || x.state === 'CANCELED'
    const tab = (st.tabs.deploys ?? 0) % 2, list = d.deploys.filter((x) => (!st.project || x.project === st.project) && (!tab || failed(x)))
    return [
      { min: 4, grow: 0, boxes: [{ id: 'month', title: 'the last 30 days', draw(s, at) {
        const b = inner(at), col = Math.floor(b.w / 4)
        ;[[num(d.month.n), 'deploys', C.b], [num(d.month.failed), 'failed', d.month.failed ? C.r : C.g], [time(d.month.build), 'a build', C.y], [num(d.year), 'a year', C.b]].forEach(([n, l, ink], i) => { s.put(b.y, b.x + i * col, n, `${ink};${C.bold}`, col - 1); s.put(b.y + 1, b.x + i * col, l, C.dim, col - 1) })
      } }] },
      { min: 10, grow: 0, boxes: [{ id: 'year', title: 'deploys by day', draw: (s, at) => calendar(s, inner(at), d.days, now) }] },
      { min: 6, grow: 1, boxes: [
        deployList(list, now, { tabs: ['All', 'Failed'], tab, title: st.project ? `deploys of ${st.project.replace(/^kol-/, '')}` : 'deploys', empty: tab ? 'None failed' : 'No deploys' }),
        listBox({ id: 'projects', title: 'by project', rows: d.projects.map((p) => ({ ...p, key: p.name, label: p.name.replace(/^kol-/, '') })), on: (r) => st.project === r.key, pick: (r) => ({ do: 'project', id: r.key }), cols: [{ of: (r) => (r.failed ? `${r.failed} failed` : ''), ink: () => C.r, room: 44 }, { of: (r) => time(r.build), room: 60 }] }),
      ] },
    ]
  }
  if (d.view === 'studio') {
    const tabs = [['Repos', d.code.repos.map((r) => ({ key: r.name, label: r.name, n: r.lines, commits: r.commits }))], ['Packages', d.code.packages.map((p) => ({ key: p.name, label: p.name, n: p.components }))], ['Apps', d.code.apps.map((a) => ({ key: a.name, label: a.name, n: a.routes }))]]
    const tab = (st.tabs.code ?? 0) % tabs.length
    const facts = [['lines', 'lines'], ['commits', 'commits'], ['components', 'components'], ['routes', 'routes'], ['docs', 'docs'], ['logs', 'logs'], ['fonts', 'fonts']]
    return [
      { min: W - 4 >= 98 ? 4 : W - 4 >= 56 ? 7 : 10, grow: 0, boxes: [{ id: 'facts', title: `code, measured ${d.code.measured}`, draw(s, at) {
        const b = inner(at), per = b.w >= 98 ? 7 : b.w >= 56 ? 4 : 3, col = Math.floor(b.w / per)
        facts.forEach(([k, l], i) => { const y = b.y + Math.floor(i / per) * 3; if (y + 1 >= b.y + b.h) return; s.put(y, b.x + (i % per) * col, Number(d.code[k]).toLocaleString('en-US'), `${C.b};${C.bold}`, col - 1); s.put(y + 1, b.x + (i % per) * col, l, C.dim, col - 1) })
      } }] },
      { min: 6, grow: 1, boxes: [
        listBox({ id: 'code', title: ['lines of code', 'components', 'routes'][tab], tabs: tabs.map((t) => t[0]), tab, rows: [...tabs[tab][1]].sort((a, b) => b.n - a.n), cols: tab ? [] : [{ of: (r) => (r.commits == null ? '' : `${num(r.commits)} commits`), room: 56 }] }),
        listBox({ id: 'stores', title: d.storage ? `storage, ${size(d.storage.bytes)} in ${d.storage.files.toLocaleString('en-US')} files` : 'storage', rows: (d.storage?.stores ?? []).map((x) => ({ key: x.name, label: x.name, n: x.bytes, files: x.files })), format: size, cols: [{ of: (r) => `${num(r.files)} files`, room: 48 }], empty: 'The stores did not answer' }),
        listBox({ id: 'content', title: d.content ? `content, ${d.content.documents} documents` : 'content', rows: (d.content?.types ?? []).map((t) => ({ key: t.name, label: t.name, n: t.n })), empty: 'Sanity did not answer' }),
      ] },
    ]
  }
  const empty = 'No one in the last 30 minutes'
  return [
    { min: 8, grow: 1, max: 16, boxes: [{ id: 'minutes', title: `on now: ${d.live}`, note: `${some(d.half.visitors, 'visitor')} and ${some(d.half.views, 'view')} in 30 minutes`, draw(s, at) {
      const b = inner(at), cell = Math.max(1, Math.floor(b.w / 30)), top = Math.max(1, ...d.minutes.views), rows = b.h - 1
      d.minutes.views.forEach((v, i) => {
        const e = Math.round((v / top) * rows * 8), x = b.x + i * cell, w = Math.max(1, cell - 1)
        for (let r = 0; r < rows; r++) { const k = Math.min(8, e - (rows - 1 - r) * 8); if (k > 0) s.put(b.y + r, x, ' ▁▂▃▄▅▆▇█'[k].repeat(w), C.g, w) }
        if (!v) s.put(b.y + rows - 1, x, '.'.repeat(w), C.dim, w)
      })
      s.put(b.y + rows, b.x, '30 minutes ago', C.dim, b.w)
      if (b.w >= 24) s.put(b.y + rows, b.x + Math.min(b.w, cell * 30) - 4, 'now', C.dim, 4)
    } }] },
    { min: 6, grow: 1, boxes: [listBox({ id: 'pages', title: 'pages', rows: d.pages, empty }), listBox({ id: 'places', title: 'places', rows: d.places, empty }), listBox({ id: 'sites', title: 'sites', rows: d.sites, empty })] },
  ]
}
