import { figletLines } from '@kolkrabbi/kol-terminal/figlet'
import { shadowCells, cellsAnsi } from '@kolkrabbi/kol-terminal/cells'
import { BadKey, DEFAULT_URL, fetchPulse } from './read.js'
import { frame } from './draw.js'
import { COLOURS, frameOf, tint } from './frame.js'
import { COMPARES, METRICS, RANGES, VIEWS } from './views.js'

export { COLOURS, COMPARES, DEFAULT_URL, METRICS, RANGES, VIEWS }
export const EVERY = 30
/** The shortest time the name stays on the load screen, in ms. */
const HOLD = 1000

/** The dashboard's keys, as `?`, the README and the showcase list them. `foot` is the word on the last row, `touch` the button on a phone. */
export const KEYS = [
  { key: '1', label: '1 to 7', about: 'The screens: overview, traffic, audience, apps, deploys, studio, live' },
  { key: 'n', label: 'n p', about: 'The next and the previous screen', touch: 'Screen' },
  { key: 'tab', label: 'Tab', about: 'The next box, Shift+Tab the one before', foot: 'box', touch: 'Box' },
  { key: 'down', label: '↑ ↓', about: 'Along a list' },
  { key: 'enter', label: 'Enter', about: 'Filter every screen by the lit row, or take the filter off', foot: 'filter' },
  { key: 'right', label: '← →', about: 'A date on the chart, a number, or a box\'s tab' },
  { key: ']', label: '[ ]', about: 'A box\'s tab', foot: 'tab', touch: 'Tab' },
  { key: 't', label: 't', about: 'The period, T back', foot: 'period', touch: 'Period' },
  { key: 'v', label: 'v', about: 'The number the chart draws', foot: 'number' },
  { key: 'x', label: 'x', about: 'What it is set against: the period before, a year earlier, nothing', foot: 'compare' },
  { key: 'z', label: 'z', about: 'The lit box on the whole screen', foot: 'zoom' },
  { key: '/', label: '/', about: 'Find in the lit list', foot: 'find' },
  { key: 'esc', label: 'Esc', about: 'One step back: the search, the zoom, then each filter', touch: 'Back' },
  { key: 'c', label: 'c', about: 'The colours: the terminal\'s own, one, none' },
  { key: 'r', label: 'r', about: 'Refresh now' },
  { key: '?', label: '?', about: 'These keys', foot: 'keys' },
  { key: 'q', label: 'q', about: 'Quit', foot: 'quit' },
]

/** The command's flags. */
export const FLAGS = [
  { flag: '--view', about: `The screen it opens on: ${VIEWS.map((v) => v.id).join(', ')}` },
  { flag: '--range', about: `The period: ${RANGES.map((r) => r.id).join(', ')}` },
  { flag: '--app', about: 'One app alone, by its id: media' },
  { flag: '--url', env: 'KOL_PULSE_URL', about: `The feed. ${DEFAULT_URL} without it` },
  { flag: '--key', env: 'KOL_PULSE_KEY', about: 'Your key. It shows your sites alone' },
  { flag: '--name', about: 'The word in large letters while it loads. The feed\'s host without it' },
  { flag: '--once', about: 'Print one frame and exit' },
]

/**
 * The name in TG Gullhamrar 8 with the hatch shadow, as ANSI lines; empty when it is wider than `width`.
 * @param {string} name
 * @param {number} width
 * @returns {Promise<string[]>}
 */
export async function bannerLines(name, width) {
  if (!name) return []
  try {
    const cells = shadowCells(await figletLines(name, 'TG Gullhamrar 8'), 'hatch')
    if (Math.max(...cells.map((r) => r.length)) > width) return []
    return cellsAnsi(cells).split('\n')
  } catch { return [] }
}

const known = (list, id, first) => (list.some((x) => (x.id ?? x) === id) ? id : first)

/** The state a run opens with: what was kept, then what was asked for. */
export function openState({ view, range, app, colours } = {}, kept = {}) {
  const k = kept && !Array.isArray(kept) ? kept : {}
  return {
    view: known(VIEWS, view, 'overview'), range: known(RANGES, range ?? k.range, '28d'), compare: known(COMPARES, k.compare, 'previous'), metric: known(METRICS, k.metric, 'visitors'),
    colours: known(COLOURS, colours ?? k.colours, 'terminal'),
    app: app || null, filters: [], project: null, box: null, sel: {}, tabs: {}, zoom: false, find: '', typing: false, help: false, cursor: null,
  }
}

/** What a screen asks the feed: only the options that change its answer, so one kept answer serves them all. */
export function queryOf(st) {
  const { view, range, compare, metric } = st
  const narrow = { app: st.app ?? '', filter: st.filters.map((f) => `${f.key}:${f.value}`) }
  if (view === 'studio') return { view }
  if (view === 'deploys') return { view, app: narrow.app }
  if (view === 'live') return { view, ...narrow }
  if (view === 'apps') return { view, range, compare, filter: narrow.filter }
  return { view, range, compare, ...(view !== 'audience' && { metric }), ...narrow }
}

/**
 * The readings: the last answer of each question, and what went wrong. An answer with no `view` is an older feed's.
 * @param {object} o
 * @param {string} o.url
 * @param {string} [o.key]
 */
export function reader({ url, key }) {
  const answers = new Map(), errors = new Map(), history = []
  const idOf = (st) => JSON.stringify(queryOf(st))
  const me = {
    old: null, history,
    data: (st) => answers.get(idOf(st)) ?? null,
    err: (st) => errors.get(idOf(st)) ?? '',
    async read(st) {
      const id = idOf(st)
      try {
        const data = await fetchPulse(url, key, queryOf(st))
        errors.delete(id)
        if (!data.view) {
          me.old = data
          history.push({ today: data.today ?? 0, live: data.live ?? 0 })
          history.splice(0, history.length - 500)
          return
        }
        me.old = null
        answers.delete(id)
        answers.set(id, data)
        if (answers.size > 40) answers.delete(answers.keys().next().value)
      } catch (e) {
        if (e instanceof BadKey) throw e
        errors.set(id, e.refused ? e.message : `offline: ${e.name === 'TimeoutError' ? 'timeout' : e.message}`)
      }
    },
  }
  return me
}

/** The frame for a state: the load screen while `opening`, then the view's, or an older feed's one screen. */
export function show({ W, H, st, feed, busy = false, opening = false, banner = [], host }) {
  if (opening || !feed.old) return frameOf({ W, H, st, data: opening ? null : feed.data(st), err: feed.err(st), busy, banner, host, keys: KEYS })
  const text = frame({ W, H, data: feed.old, history: feed.history, err: feed.err(st), note: 'an older feed: one screen', banner: [], host, every: EVERY })
  return { text: tint(text, st.colours), hots: [], boxes: [], lists: {} }
}

/**
 * The dashboard as a program, for a terminal (`@kolkrabbi/kol-terminal/run`) or a page (`TerminalWindow`): seven screens, the
 * one on show read again every 30 s.
 * @param {object}   [o]
 * @param {string}   [o.url]
 * @param {string}   [o.key]
 * @param {string}   [o.name]  the word on the load screen; the feed's host without it, '' for none
 * @param {string}   [o.view]  one of `VIEWS`
 * @param {string}   [o.range]  one of `RANGES`
 * @param {string}   [o.app]
 * @param {string}   [o.colours]  one of `COLOURS`
 * @param {function} [o.load]  `() => settings`, the kept period, comparison, number and colours
 * @param {function} [o.save]  `(settings) => void`
 */
export function pulse({ url = DEFAULT_URL, key, name, view, range, app, colours, load = () => ({}), save = () => {} } = {}) {
  const host = new URL(url).host
  return {
    title: 'pulse',
    about: 'A site\'s visitors and deploys, live.',
    keys: KEYS,
    mouse: true,
    start({ cols, rows, draw, exit }) {
      let W = cols, H = rows, banner = [], timer = null, over = false, paused = false, turn = 0, busy = false, opening = true, answered = false, hold = null, last = { hots: [], boxes: [], lists: {} }
      const st = openState({ view, range, app, colours }, load())
      const feed = reader({ url, key })
      const paint = () => {
        if (over) return
        last = show({ W, H, st, feed, busy, opening, banner, host })
        draw(last.text, { typing: st.typing })
      }
      const open = () => { opening = false; banner = []; clearTimeout(hold) }
      const held = () => { hold = null; if (answered) open(); paint() }
      const read = async () => {
        clearTimeout(timer)
        const mine = ++turn
        busy = true
        paint()
        try { await feed.read(st) } catch (e) { if (!over) exit(1, e); return }
        if (over || mine !== turn) return
        busy = false
        answered = true
        if (!hold) open()
        paint()
        if (!paused && st.view !== 'studio') timer = setTimeout(read, EVERY * 1000)
      }
      const readOnceKeysRest = () => { clearTimeout(timer); turn++; busy = true; paint(); timer = setTimeout(read, 150) }
      const letter = async () => {
        const width = W
        const lines = await bannerLines(name ?? host, width)
        if (width !== W || !opening || over) return
        clearTimeout(hold)
        banner = lines.length + 6 <= H ? lines : []
        if (!banner.length) { held(); return }
        hold = setTimeout(held, HOLD)
        paint()
      }
      const keep = () => save({ range: st.range, compare: st.compare, metric: st.metric, colours: st.colours })
      const turnOf = (list, id, by) => list[(list.findIndex((x) => x.id === id) + by + list.length) % list.length].id
      const boxNow = () => last.boxes.find((b) => b.id === last.lit)
      const enter = (box, row) => { const r = last.lists[box.id]?.shown[row]; if (r && box.pick) act(box.pick(r)) }
      function act(a) {
        const was = JSON.stringify(queryOf(st))
        if (a.do === 'key') { press(a.key); return }
        if (a.do === 'view') { if (a.id !== st.view) Object.assign(st, { view: a.id, box: null, zoom: false, find: '', cursor: null }) }
        else if (a.do === 'range') Object.assign(st, { range: a.id ?? turnOf(RANGES, st.range, a.by ?? 1), cursor: null, sel: {} })
        else if (a.do === 'compare') st.compare = turnOf(COMPARES, st.compare, 1)
        else if (a.do === 'metric') { st.metric = a.id; if (last.boxes.some((b) => b.id === 'numbers')) st.box = 'numbers' }
        else if (a.do === 'app') Object.assign(st, { app: st.app === a.id ? null : a.id, find: '', cursor: null, project: null })
        else if (a.do === 'filter') {
          const on = st.filters.some((f) => f.key === a.key && f.value === a.value)
          st.filters = [...st.filters.filter((f) => f.key !== a.key), ...(on ? [] : [{ key: a.key, value: a.value, label: a.label }])]
          Object.assign(st, { find: '', cursor: null, sel: {} })
        }
        else if (a.do === 'project') { st.project = st.project === a.id ? null : a.id; st.sel.deploys = 0 }
        else if (a.do === 'tab') { st.box = a.box; st.tabs[a.box] = a.at; st.sel[a.box] = 0; st.find = '' }
        else if (a.do === 'focus') { if (a.box !== st.box) Object.assign(st, { box: a.box, find: '' }) }
        else if (a.do === 'cursor') { st.box = 'chart'; st.cursor = a.at }
        else if (a.do === 'help') st.help = false
        else if (a.do === 'row') { st.box = a.box; st.sel[a.box] = a.row; enter(last.boxes.find((b) => b.id === a.box), a.row); return paint() }
        keep()
        if (JSON.stringify(queryOf(st)) !== was) readOnceKeysRest()
        else paint()
      }
      const move = (box, by) => {
        const shown = last.lists[box?.id]?.shown
        if (shown?.length) st.sel[box.id] = Math.max(0, Math.min(shown.length - 1, Math.min(st.sel[box.id] ?? 0, shown.length - 1) + by))
        paint()
      }
      const back = () => {
        if (st.help) st.help = false
        else if (st.find) st.find = ''
        else if (st.zoom) st.zoom = false
        else if (st.cursor != null) st.cursor = null
        else if (st.project) st.project = null
        else if (st.filters.length) { const f = st.filters.at(-1); act({ do: 'filter', ...f }); return }
        else if (st.app) { act({ do: 'app', id: st.app }); return }
        paint()
      }
      const type = (k) => {
        if (k === 'enter' || k === 'tab') st.typing = false
        else if (k === 'esc') Object.assign(st, { typing: false, find: '' })
        else if (k === 'backspace') st.find = [...st.find].slice(0, -1).join('')
        else if (k === 'up' || k === 'down') { move(boxNow(), k === 'up' ? -1 : 1); return }
        else if ([...k].length === 1) { st.find += k; st.sel[boxNow()?.id] = 0 }
        paint()
      }
      function press(k) {
        if (st.typing) { type(k); return }
        if (k === 'q') { exit(0); return }
        if (opening) open()
        if (k === 'r') { read(); return }
        if (feed.old) { if (k === 'c') { st.colours = COLOURS[(COLOURS.indexOf(st.colours) + 1) % COLOURS.length]; keep(); paint() } return }
        if (k === '?') { st.help = !st.help; paint(); return }
        if (st.help) { st.help = false; if (k === 'esc') { paint(); return } }
        const box = boxNow(), at = last.boxes.indexOf(box), n = last.boxes.length
        const page = Math.max(1, (last.lists[box?.id]?.room ?? 10) - 1)
        if (/^[1-7]$/.test(k)) act({ do: 'view', id: VIEWS[k - 1].id })
        else if (k === 'n' || k === 'p') act({ do: 'view', id: turnOf(VIEWS, st.view, k === 'n' ? 1 : -1) })
        else if (k === 'tab' || k === 'shift+tab') { if (n) act({ do: 'focus', box: last.boxes[(at + (k === 'tab' ? 1 : -1) + n) % n].id }) }
        else if (k === 'up' || k === 'k') move(box, -1)
        else if (k === 'down' || k === 'j') move(box, 1)
        else if (k === 'pageup') move(box, -page)
        else if (k === 'pagedown') move(box, page)
        else if (k === 'home') move(box, -1e9)
        else if (k === 'end') move(box, 1e9)
        else if (k === 'enter') { if (box?.kind === 'list') enter(box, Math.min(st.sel[box.id] ?? 0, (last.lists[box.id]?.shown.length ?? 1) - 1)) }
        else if ((k === 'left' || k === 'right') && box?.side) act(box.side(k === 'left' ? -1 : 1))
        else if ('left right [ ]'.split(' ').includes(k)) { if (box?.tabs) act({ do: 'tab', box: box.id, at: (box.tab + (k === 'left' || k === '[' ? -1 : 1) + box.tabs.length) % box.tabs.length }) }
        else if (k === 't' || k === 'T') act({ do: 'range', by: k === 't' ? 1 : -1 })
        else if (k === 'v' || k === 'V') act({ do: 'metric', id: turnOf(METRICS, st.metric, k === 'v' ? 1 : -1) })
        else if (k === 'x') act({ do: 'compare' })
        else if (k === 'z') { st.zoom = !st.zoom; st.box = box?.id ?? null; paint() }
        else if (k === '/') { if (box?.kind === 'list') { Object.assign(st, { typing: true, find: '', box: box.id }); paint() } }
        else if (k === 'c') { st.colours = COLOURS[(COLOURS.indexOf(st.colours) + 1) % COLOURS.length]; keep(); paint() }
        else if (k === 'esc') back()
      }
      paint()
      letter()
      read()
      return {
        key: press,
        paste(text) { if (st.typing) { st.find += text.replace(/[\x00-\x1f\x7f]/g, ' ').trim(); paint() } },
        click(col, row) {
          if (opening) open()
          const at = last.hots.findLast((h) => row >= h.y && row < h.y + h.h && col >= h.x && col < h.x + h.w)
          if (st.typing) st.typing = false
          if (at) act(at.act); else paint()
        },
        wheel(by) { move(boxNow(), by) },
        resize(c, r) { W = c; H = r; paint(); if (opening) letter() },
        pause() { paused = true; clearTimeout(timer) },
        resume() { if (paused) { paused = false; read() } },
        stop() { over = true; clearTimeout(timer); clearTimeout(hold) },
      }
    },
  }
}
