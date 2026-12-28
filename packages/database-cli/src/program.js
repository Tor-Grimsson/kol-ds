import { KEYMAP, KIND_MARK, MAX_SHOWN, SCOPES, cellText, completionsOf, createSession, gridOf, matchRows, moveCell, oneLine, opensList, sortOf } from '@kolkrabbi/kol-database/core'
import { C, cellsOf, fit, screen } from '@kolkrabbi/kol-terminal/screen'
import { edit, insert, wordAt } from './editor.js'

const TERMINAL_KEYS = {
  help: { key: 'f1', label: 'F1', touch: 'Help' },
  run: { key: 'ctrl+r', label: 'Ctrl+R', touch: 'Run' },
  save: { key: 'ctrl+s', label: 'Ctrl+S' },
  search: { key: 'q', touch: 'Search' },
  filter: { key: '/', touch: 'Filter' },
  complete: { key: 'ctrl+space' },
  peek: { key: 'enter', touch: 'Enter' },
}
/** Every key, `{ id, scope, key, label, about, touch }`, under the terminal's key names. */
export const KEYS = [
  ...KEYMAP.map((k) => ({ id: k.id, scope: k.scope, key: k.key, label: k.label, about: k.about, ...TERMINAL_KEYS[k.id] })),
  { id: 'next', scope: 'any', key: 'tab', label: 'Tab', about: 'Next box', touch: 'Tab' },
  { id: 'quit', scope: 'any', key: 'ctrl+c', label: 'Ctrl+C', about: 'Quit' },
  { id: 'boxes', scope: 'page', label: '1 2 3', about: 'Tables, Query, Result' },
  { id: 'tabs', scope: 'page', label: ', .', about: 'Tab before, tab after' },
  { id: 'new', scope: 'page', key: 'n', label: 'N', about: 'New query' },
  { id: 'close', scope: 'page', key: 'x', label: 'X', about: 'Close tab' },
  { id: 'fold', scope: 'page', key: 't', label: 'T', about: 'Show or fold Tables' },
  { id: 'leave', scope: 'editor', key: 'esc', label: 'Esc', about: 'To the result' },
  { id: 'up', key: 'up', touch: '↑' }, { id: 'down', key: 'down', touch: '↓' }, { id: 'left', key: 'left', touch: '←' }, { id: 'right', key: 'right', touch: '→' },
]

/** The command's flags. */
export const FLAGS = [
  { flag: '--query', about: 'Print one result and exit' },
  { flag: '--write', about: 'Allow changes. Without it the file opens read only' },
]

const WIDE = 90
const SIDE = 30
const LIST = 8
const MOVE = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', pageup: 'PageUp', pagedown: 'PageDown', home: 'Home', end: 'End' }
const BOXES = ['tables', 'query', 'result']
const SQL = /('(?:[^']|'')*'?)|(--.*)|\b(select|from|where|group|by|having|qualify|order|limit|and|or|not|as|asc|desc|join|left|right|inner|outer|full|cross|on|distinct|between|like|in|is|null|case|when|then|else|end|with|union|all|insert|into|values|update|set|delete|create|table|view|drop)\b/gi
const width = (text) => cellsOf(text).length
const clamp = (n, max) => Math.max(0, Math.min(max, n))
/** The first row to show, so `at` is among the `room` rows after it. */
const keepIn = (top, at, room) => Math.max(0, at < top ? at : at >= top + room ? at - room + 1 : top)

/**
 * The database viewer as a program, for a terminal (`@kolkrabbi/kol-terminal/run`) or a page (`TerminalWindow`).
 * @param {object} o
 * @param {object} o.adapter      `{ name, listTables(), describeTable(name), runQuery(sql) }`, the web viewer's own
 * @param {Array}  [o.groups]     ready queries, `{ id, label, items: [{ title, sql }] }`
 * @param {object} [o.store]      `{ getItem, setItem }`, where saved queries and history are kept
 * @param {string} [o.storageKey]
 */
export function database({ adapter, groups = [], store = null, storageKey = 'kol-database-cli' }) {
  return {
    title: 'database',
    about: 'The tables of a database, a query and its result.',
    keys: KEYS,
    start({ cols, rows, draw, exit }) {
      const session = createSession({ adapter, store, storageKey })
      let W = cols, H = rows, over = false
      let box = 'result', folded = false, layer = null, filtering = false, note = ''
      let side = { at: 0, top: 0, open: new Set() }
      const places = new Map()
      let read = { result: null, filter: null, grid: null }
      let hits = []
      let sorting = null

      const wide = () => W >= WIDE
      const placeOf = (tab) => {
        if (!places.has(tab.id)) places.set(tab.id, { at: tab.text.length, top: 0, left: 0, row: 0, col: 0 })
        const p = places.get(tab.id)
        p.at = clamp(p.at, tab.text.length)
        return p
      }
      const gridFor = (tab) => {
        if (read.result !== tab.result || read.filter !== tab.filter) read = { result: tab.result, filter: tab.filter, grid: gridOf(tab.result, { filter: tab.filter, limit: MAX_SHOWN }) }
        return read.grid
      }
      const sideRows = () => session.state().tables.flatMap((table) => [
        { table },
        ...(side.open.has(table.name) ? table.columns.map((column) => ({ table, column })) : []),
      ])

      const sort = (tab, name, col) => { sorting = { id: tab.id, col, was: tab.result }; session.sort(name) }
      const go = (to) => { box = to; filtering = false; layer = null }

      const searchRows = (words) => {
        const { tables, saved, history } = session.state()
        const all = [
          ...tables.map((t) => ({ label: t.name, group: 'Tables', run: () => session.openTable(t) })),
          ...groups.flatMap((g) => g.items.map((e) => ({ label: e.title, group: g.label, about: e.sql, run: () => session.openEntry(e, g) }))),
          ...saved.map((s) => ({ label: s.name, group: 'Saved queries', about: s.sql, run: () => session.openKept(s.sql, s.name) })),
          ...history.map((sql) => ({ label: oneLine(sql), group: 'History', run: () => session.openKept(sql) })),
        ]
        return words.trim() ? matchRows(all, words) : all
      }
      const suggest = (asked) => {
        const tab = session.tab()
        if (!tab) return
        const at = placeOf(tab).at
        const word = wordAt({ text: tab.text, at })
        if (!asked && !word && !opensList(tab.text.slice(0, at))) { layer = null; return }
        const low = word.toLowerCase()
        const list = completionsOf(session.state().tables).filter((o) => o.label.toLowerCase().startsWith(low))
        const done = !list.length || (!asked && list.length === 1 && list[0].label.toLowerCase() === low)
        layer = done ? null : { kind: 'complete', list, at: 0, word }
      }
      const accept = () => {
        const tab = session.tab(), p = placeOf(tab)
        const { word, list, at } = layer
        const next = insert({ text: tab.text.slice(0, p.at - word.length) + tab.text.slice(p.at), at: p.at - word.length }, list[at].label)
        layer = null
        p.at = next.at
        session.setText(next.text)
      }
      const peekLines = () => {
        const tab = session.tab()
        const grid = tab && gridFor(tab)
        const row = grid?.rows[tab.cell.row]
        return row ? grid.columns.map((c) => [c.name, cellText(row.raw[c.name], c.type)]) : []
      }

      const frame = (s, y, x, h, w, title, on, corner = 'round') => s.box(y, x, h, w, title, { corners: corner, line: on ? C.b : C.dim, ink: on ? C.b : C.bold })

      const drawTables = (s, y, x, h, w) => {
        const { status, bootError } = session.state()
        frame(s, y, x, h, w, '[1] Tables', box === 'tables' && !layer)
        hits.push({ y, x, h, w, run: () => go('tables') })
        const list = sideRows(), room = h - 2
        if (!list.length) { s.put(y + 1, x + 2, fit(bootError ?? (status === 'loading' ? 'Reading' : 'No tables'), w - 4), bootError ? C.r : C.dim, w - 4); return }
        side.at = clamp(side.at, list.length - 1)
        side.top = clamp(keepIn(side.top, side.at, room), Math.max(0, list.length - room))
        const open = session.tab()
        list.slice(side.top, side.top + room).forEach(({ table, column }, i) => {
          const n = side.top + i, lit = n === side.at && box === 'tables'
          const text = column ? `    ${column.name}` : `${side.open.has(table.name) ? '▾' : '▸'} ${table.name}`
          const type = column ? String(column.type).toLowerCase() : ''
          const inner = w - 4, tail = type && width(text) + width(type) + 1 <= inner ? type : ''
          const here = !column && open?.id === `table:${table.schema ?? ''}.${table.name}`
          s.put(y + 1 + i, x + 2, fit(text, inner - width(tail)), lit ? C.lit : column ? '' : here ? C.b : '', inner)
          if (tail) s.put(y + 1 + i, x + 2 + inner - width(tail), tail, lit ? C.lit : C.dim, width(tail))
          hits.push({ y: y + 1 + i, x: x + 1, h: 1, w: w - 2, run: () => { go('tables'); if (side.at === n || !column) { side.at = n; openSide() } else side.at = n } })
        })
      }

      const drawTabs = (s, y, x, w) => {
        const { tabs, lastMs } = session.state()
        const right = `${adapter.name ?? ''}${lastMs == null ? '' : `  ${lastMs}ms`}`
        const tail = width(right) + 24 < w ? right : ''
        const end = x + w - (tail ? width(tail) + 2 : 0)
        const sizes = tabs.list.map((t) => Math.min(24, width(t.label)) + 2)
        const at = tabs.list.findIndex((t) => t.id === tabs.at)
        let first = 0
        while (first < at && sizes.slice(first, at + 1).reduce((a, b) => a + b, 0) > end - x) first++
        let cx = x
        for (let i = first; i < tabs.list.length && cx < end; i++) {
          const tab = tabs.list[i], size = Math.min(sizes[i], end - cx)
          s.put(y, cx, fit(` ${fit(tab.label, sizes[i] - 2)} `, size), tab.id === tabs.at ? C.lit : C.dim, size)
          hits.push({ y, x: cx, h: 1, w: size, run: () => session.goTo(tab.id) })
          cx += size
        }
        if (!tabs.list.length) s.put(y, x, fit('No query open', w), C.dim, w)
        if (tail) s.put(y, x + w - width(tail), tail, C.g, width(tail))
      }

      const drawQuery = (s, y, x, h, w) => {
        const tab = session.tab(), on = box === 'query' && (!layer || layer.kind === 'complete')
        frame(s, y, x, h, w, `[2] Query${tab && session.isSaved() ? ', saved' : ''}`, on)
        hits.push({ y, x, h, w, run: () => go('query') })
        if (!tab) { s.put(y + 1, x + 2, fit('N starts a query', w - 4), C.dim, w - 4); return }
        const p = placeOf(tab), lines = tab.text.split('\n'), room = h - 2
        const head = tab.text.slice(0, p.at).split('\n')
        const row = head.length - 1, col = width(head[row])
        const gutter = String(lines.length).length + 1, inner = w - 4 - gutter
        p.top = clamp(keepIn(p.top, row, room), Math.max(0, lines.length - room))
        p.left = keepIn(p.left, col, inner)
        for (let i = 0; i < room && p.top + i < lines.length; i++) {
          const n = p.top + i, line = lines[n]
          s.put(y + 1 + i, x + 2, String(n + 1).padStart(gutter - 1), C.dim, gutter)
          const inks = Array(width(line)).fill('')
          for (const m of line.matchAll(SQL)) {
            const from = width(line.slice(0, m.index)), ink = m[1] ? C.g : m[2] ? C.dim : C.bold
            inks.fill(ink, from, from + width(m[0]))
          }
          cellsOf(line).slice(p.left, p.left + inner).forEach((ch, c) => { if (ch) s.put(y + 1 + i, x + 2 + gutter + c, ch, inks[p.left + c], inner - c) })
          hits.push({ y: y + 1 + i, x: x + 2 + gutter, h: 1, w: inner, run: (cx) => { go('query'); p.at = lines.slice(0, n).join('\n').length + (n ? 1 : 0) + [...cellsOf(line).slice(0, p.left + cx).join('')].join('').length } })
        }
        if (on) {
          const under = cellsOf(lines[row])[col] || ' '
          const cy = y + 1 + row - p.top, cx = x + 2 + gutter + col - p.left
          s.put(cy, cx, under, C.lit, 2)
          if (layer?.kind === 'complete') return { cy, cx: cx - width(layer.word) }
        }
        return null
      }

      const drawResult = (s, y, x, h, w) => {
        const tab = session.tab(), on = box === 'result' && !layer
        frame(s, y, x, h, w, '[3] Result', on)
        hits.push({ y, x, h, w, run: () => go('result') })
        const inner = w - 4, top = y + 1, room = h - 2
        if (!tab || room < 1) return
        const grid = gridFor(tab)
        if (tab.error) {
          const cells = cellsOf(oneLine(tab.error))
          for (let i = 0; i < room && i * inner < cells.length; i++) s.put(top + i, x + 2, cells.slice(i * inner, (i + 1) * inner).join(''), C.r, inner)
          return
        }
        const count = tab.busy ? 'Running' : !tab.result ? 'Not run yet' : tab.filter ? `${grid.matched} of ${grid.total} rows` : `${grid.total}${tab.result.more ? '+' : ''} row${grid.total === 1 ? '' : 's'}`
        const shown = grid.matched > grid.rows.length ? `, first ${grid.rows.length} shown` : ''
        s.put(top, x + 2, fit(count + shown, inner), C.dim, inner)
        if (filtering || tab.filter) {
          const from = width(count + shown) + 2, space = inner - from
          if (space > 3) {
            const words = cellsOf(tab.filter), cut = words.slice(Math.max(0, words.length - space + 3)).join('')
            s.put(top, x + 2 + from, `/ ${cut}`, C.y, space)
            if (filtering) s.put(top, x + 4 + from + width(cut), ' ', C.lit, 1)
          }
        }
        if (!grid.columns.length || room < 3) return
        const p = placeOf(tab), sorted = sortOf(tab.text), body = room - 2
        const cell = { row: clamp(tab.cell.row, Math.max(0, grid.rows.length - 1)), col: clamp(tab.cell.col, grid.columns.length - 1) }
        p.row = clamp(keepIn(p.row, cell.row, body), Math.max(0, grid.rows.length - body))
        const numbers = String(grid.rows.length).length
        const space = inner - numbers - 1
        const heads = grid.columns.map((c) => ({ mark: sorted?.column === c.name ? (sorted.dir === 'asc' ? ' ↑' : ' ↓') : '', kind: KIND_MARK[c.kind] }))
        const sizes = grid.columns.map((c, i) => Math.min(space, Math.min(32, Math.max(width(c.name) + width(heads[i].mark), ...grid.rows.map((r) => width(r.cells[i].text))))))
        p.col = Math.min(p.col, cell.col)
        const reach = () => sizes.slice(p.col, cell.col + 1).reduce((a, b) => a + b + 2, -2)
        while (p.col < cell.col && reach() > space) p.col++
        s.put(top + 1, x + 2, '#'.padStart(numbers), C.dim, numbers)
        let cx = x + 2 + numbers + 1
        const end = x + 2 + inner
        for (let c = p.col; c < sizes.length && cx < end; c++) {
          const size = Math.min(sizes[c], end - cx), right = grid.columns[c].kind === 'number', col = c
          s.put(top + 1, cx, fit(grid.columns[c].name + heads[c].mark, size, right), C.y, size)
          hits.push({ y: top + 1, x: cx, h: 1, w: size, run: () => { go('result'); sort(tab, grid.columns[col].name, col) } })
          for (let i = 0; i < body && p.row + i < grid.rows.length; i++) {
            const n = p.row + i, value = grid.rows[n].cells[c], here = n === cell.row && c === cell.col
            s.put(top + 2 + i, cx, fit(value.text, size, right), here && on ? C.lit : value.empty ? C.dim : here ? C.bold : '', size)
            hits.push({ y: top + 2 + i, x: cx, h: 1, w: size, run: () => { go('result'); session.setCell({ row: n, col }) } })
          }
          cx += size + 2
        }
        for (let i = 0; i < body && p.row + i < grid.rows.length; i++) s.put(top + 2 + i, x + 2, String(p.row + i + 1).padStart(numbers), C.dim, numbers)
      }

      const drawKeys = (s) => {
        const scope = filtering || layer?.kind === 'search' ? null : box === 'query' ? 'editor' : box === 'result' ? 'grid' : 'page'
        const list = note ? [['', note]] : layer?.kind === 'peek' || layer?.kind === 'help' ? [['Esc', 'Close'], ['↑↓', 'Move']]
          : layer?.kind === 'complete' ? [['Enter', 'Take it'], ['↑↓', 'Move'], ['Esc', 'Close']]
          : !scope ? [['Enter', filtering ? 'Keep' : 'Open'], ['Esc', filtering ? 'Clear' : 'Close']]
          : [...(scope === 'page' ? [['Enter', 'Open'], ['→', 'Columns']] : []), ...KEYS.filter((k) => k.about && (k.scope === scope || k.scope === 'any' || (k.scope === 'page' && scope === 'grid'))).sort((a, b) => (b.id === 'help') - (a.id === 'help') || (b.id === 'quit') - (a.id === 'quit') || (b.scope === scope) - (a.scope === scope)).map((k) => [k.label, k.about])]
        let x = 1
        for (const [label, about] of list) {
          const size = width(label) + width(about) + 1
          if (x + size > W - 1) { if (x === 1) s.put(H - 1, x, fit(about, W - 2), C.dim, W - 2); break }
          if (label) s.put(H - 1, x, label, C.bold, width(label))
          s.put(H - 1, x + width(label) + (label ? 1 : 0), about, note ? C.y : C.dim, width(about))
          x += size + 2
        }
      }

      const clear = (s, y, x, h, w) => { for (let i = 0; i < h; i++) s.put(y + i, x, ' '.repeat(w), '', w) }

      const drawLayer = (s, spot) => {
        if (layer.kind === 'complete') {
          const names = layer.list, h = Math.min(LIST, names.length, H - 3) + 2
          const w = Math.min(W - 2, 6 + Math.max(...names.map((o) => width(o.label) + width(o.detail ?? ''))))
          const y = spot.cy + 1 + h <= H - 1 ? spot.cy + 1 : Math.max(0, spot.cy - h), x = clamp(spot.cx - 2, W - w)
          layer.top = keepIn(layer.top ?? 0, layer.at, h - 2)
          clear(s, y, x, h, w)
          frame(s, y, x, h, w, '', true)
          names.slice(layer.top, layer.top + h - 2).forEach((o, i) => {
            const lit = layer.top + i === layer.at, detail = o.detail ?? '', n = layer.top + i
            s.put(y + 1 + i, x + 1, ' '.repeat(w - 2), lit ? C.lit : '', w - 2)
            s.put(y + 1 + i, x + 2, fit(o.label, w - 5 - width(detail)), lit ? C.lit : '', w - 4)
            s.put(y + 1 + i, x + w - 2 - width(detail), detail, lit ? C.lit : C.y, width(detail))
            hits.push({ y: y + 1 + i, x, h: 1, w, run: () => { layer.at = n; accept() } })
          })
          return
        }
        const w = Math.min(W - 2, 72), inner = w - 4
        let lines
        if (layer.kind === 'help') {
          lines = Object.entries(SCOPES).flatMap(([scope, name], i) => [...(i ? [['', '']] : []), [name, '', C.b], ...KEYS.filter((k) => k.scope === scope && k.about).map((k) => [k.label, k.about, C.bold])])
        } else if (layer.kind === 'peek') {
          const names = Math.min(20, Math.max(...peekLines().map(([n]) => width(n)), 1))
          lines = peekLines().flatMap(([name, value]) => {
            const cells = cellsOf(value), size = Math.max(4, inner - names - 2), parts = []
            for (let i = 0; i < Math.max(1, cells.length); i += size) parts.push([i ? '' : name, cells.slice(i, i + size).join(''), C.y])
            return parts
          })
        } else lines = searchRows(layer.words).map((r) => [r.label, r.group, '', r])
        const search = layer.kind === 'search' ? 1 : 0
        const h = Math.min(H - 2, search ? Math.max(8, Math.min(18, lines.length + 3)) : lines.length + 2)
        const y = Math.max(0, Math.floor((H - 1 - h) / 2)), x = Math.floor((W - w) / 2), room = h - 2 - search
        clear(s, y, x, h, w)
        frame(s, y, x, h, w, { help: 'Keys', peek: `Row ${(session.tab()?.cell.row ?? 0) + 1}`, search: 'Search queries' }[layer.kind], true)
        hits.push({ y: 0, x: 0, h: H, w: W, run: () => { layer = null } }, { y, x, h, w, run: () => {} })
        if (search) {
          const cut = cellsOf(layer.words).slice(-(inner - 1)).join('')
          s.put(y + 1, x + 2, cut, '', inner)
          s.put(y + 1, x + 2 + width(cut), ' ', C.lit, 1)
          if (!lines.length) s.put(y + 2, x + 2, 'Nothing found', C.dim, inner)
          layer.at = clamp(layer.at, Math.max(0, lines.length - 1))
          layer.top = keepIn(layer.top ?? 0, layer.at, room)
        } else {
          layer.most = Math.max(0, lines.length - room)
          layer.top = clamp(layer.top ?? 0, layer.most)
        }
        const first = search ? 0 : Math.min(20, Math.max(...lines.map((l) => (l[1] || layer.kind === 'peek' ? width(l[0]) : 0))))
        lines.slice(layer.top, layer.top + room).forEach(([a, b, ink, row], i) => {
          const at = y + 1 + search + i
          if (!search) {
            s.put(at, x + 2, b || layer.kind === 'peek' ? fit(a, first) : fit(a, inner), ink ?? '', inner)
            if (b) s.put(at, x + 4 + first, fit(b, inner - first - 2), '', inner - first - 2)
            return
          }
          const n = layer.top + i, lit = n === layer.at ? C.lit : ''
          s.put(at, x + 2, fit(a, inner - width(b) - 1) + ' ', lit, inner)
          s.put(at, x + 2 + inner - width(b), b, lit || C.dim, width(b))
          hits.push({ y: at, x: x + 1, h: 1, w: w - 2, run: () => { layer = null; row.run() } })
        })
      }

      const show = () => {
        if (over) return
        hits = []
        const s = screen(W, H)
        const pinned = wide() && !folded, covers = !wide() && box === 'tables'
        const left = pinned ? SIDE : 0, main = W - left
        const boxed = H >= 24
        const query = clamp(session.tab()?.text.split('\n').length ?? 1, 8)
        const qh = Math.min(Math.max(query, H >= 24 ? 4 : 1), Math.max(1, Math.floor(H / 4))) + 2
        const ty = boxed ? 3 : 1
        if (boxed) frame(s, 0, left, 3, main, '', false)
        drawTabs(s, boxed ? 1 : 0, left + (boxed ? 2 : 1), main - (boxed ? 4 : 2))
        const spot = drawQuery(s, ty, left, qh, main)
        drawResult(s, ty + qh, left, H - 1 - ty - qh, main)
        if (pinned || covers) {
          const w = pinned ? SIDE : Math.min(SIDE, W)
          if (covers) { clear(s, 0, 0, H - 1, w); hits = hits.filter((h) => h.x >= w || h.x + h.w > w) }
          drawTables(s, 0, 0, H - 1, w)
        }
        if (layer?.kind === 'complete' && !spot) layer = null
        if (layer) drawLayer(s, spot)
        drawKeys(s)
        draw(s.toString(), { typing: box === 'query' || filtering || layer?.kind === 'search' })
      }

      const openSide = () => {
        const row = sideRows()[side.at]
        if (!row) return
        if (row.column) { const tab = session.tab(); if (tab) { type(row.column.name); go('query') } else session.openQuery(row.column.name); return }
        session.openTable(row.table)
        if (!wide()) go('result')
      }
      const type = (text) => {
        const tab = session.tab()
        if (!tab) return
        const p = placeOf(tab), next = insert({ text: tab.text, at: p.at }, text)
        p.at = next.at
        session.setText(next.text)
      }
      const turn = (by) => {
        const { list, at } = session.state().tabs
        if (list.length) session.goTo(list[(list.findIndex((t) => t.id === at) + by + list.length) % list.length].id)
      }

      const inTables = (key) => {
        const list = sideRows(), row = list[side.at]
        const step = { up: -1, down: 1, pageup: -20, pagedown: 20, home: -Infinity, end: Infinity }[key]
        if (step) { side.at = clamp(side.at + step, Math.max(0, list.length - 1)); return }
        if (key === 'enter') openSide()
        else if (key === 'right' && row) side.open.add(row.table.name)
        else if (key === 'left' && row) { side.open.delete(row.table.name); side.at = Math.max(0, sideRows().findIndex((r) => r.table === row.table)) }
      }
      const inQuery = (key) => {
        const tab = session.tab()
        if (key === 'esc') { go('result'); return }
        if (!tab) return
        if (key === 'ctrl+space') { suggest(true); return }
        const p = placeOf(tab), next = edit({ text: tab.text, at: p.at }, key)
        if (!next) return
        p.at = next.at
        const typed = next.text !== tab.text
        if (typed) session.setText(next.text)
        if (typed && key !== 'enter' && key !== 'delete' && key !== 'ctrl+u' && (key !== 'backspace' || layer)) suggest(false)
        else layer = null
      }
      const inResult = (key) => {
        const tab = session.tab()
        if (!tab?.result) return
        const grid = gridFor(tab)
        if (key === 'enter') { if (grid.rows.length) layer = { kind: 'peek' }; return }
        if (key === 's') { const column = grid.columns[tab.cell.col]; if (column) sort(tab, column.name, tab.cell.col); return }
        if (key === 'esc' && tab.filter) { session.setFilter(''); return }
        const cell = moveCell(tab.cell, MOVE[key], { rows: grid.rows.length, cols: grid.columns.length })
        if (cell) session.setCell(cell)
      }
      const inFilter = (key) => {
        const said = session.tab()?.filter ?? ''
        if (key === 'enter' || key === 'tab' || key === 'down') { filtering = false; session.keepFilter() }
        else if (key === 'esc') { filtering = false; session.setFilter('') }
        else if (key === 'backspace') session.setFilter([...said].slice(0, -1).join(''))
        else if (key === 'ctrl+u') session.setFilter('')
        else if ([...key].length === 1) session.setFilter(said + key)
      }
      const inLayer = (key) => {
        const step = { up: -1, down: 1, pageup: -10, pagedown: 10 }[key]
        if (key === 'esc') { layer = null; return true }
        if (layer.kind === 'complete') {
          if (step) layer.at = clamp(layer.at + step, layer.list.length - 1)
          else if (key === 'enter' || key === 'tab') accept()
          else return false
          return true
        }
        if (layer.kind === 'search') {
          if (step) layer.at = Math.max(0, layer.at + step)
          else if (key === 'enter') { const row = searchRows(layer.words)[layer.at]; if (row) { go(box === 'tables' ? 'result' : box); row.run() } }
          else if (key === 'backspace') layer = { kind: 'search', words: [...layer.words].slice(0, -1).join(''), at: 0 }
          else if ([...key].length === 1) layer = { kind: 'search', words: layer.words + key, at: 0 }
          return true
        }
        if (step) layer.top = clamp((layer.top ?? 0) + step, layer.most ?? 0)
        else if (key === 'enter' || key === 'q' || key === 'f1') layer = null
        return true
      }

      const press = (key) => {
        note = ''
        if (key === 'ctrl+c') { exit(0); return }
        if (layer && inLayer(key)) return
        if (key === 'f1') { layer = { kind: 'help' }; return }
        if (key === 'ctrl+r') { layer = null; session.run(); return }
        if (key === 'ctrl+s') {
          if (!session.tab()?.text.trim()) return
          if (session.isSaved()) { session.unsave(); note = 'No longer saved' } else { session.save(); note = 'Saved' }
          return
        }
        if (filtering) { inFilter(key); return }
        if (key === 'tab' || key === 'shift+tab') {
          const list = folded && wide() ? BOXES.slice(1) : BOXES
          go(list[(list.indexOf(box) + (key === 'tab' ? 1 : -1) + list.length) % list.length])
          return
        }
        if (box === 'query') { inQuery(key); return }
        if ('123'.includes(key)) { if (key === '1') folded = false; go(BOXES[key - 1]); return }
        if (key === '/') { if (session.tab()) { go('result'); filtering = true } return }
        if (key === 'q') { layer = { kind: 'search', words: '', at: 0 }; return }
        if (key === '?') { layer = { kind: 'help' }; return }
        if (key === 'n') { go('query'); session.openQuery(); return }
        if (key === 'x') { const tab = session.tab(); if (tab) { places.delete(tab.id); session.close(tab.id) } return }
        if (key === ',' || key === '.') { turn(key === ',' ? -1 : 1); return }
        if (key === 't') {
          if (wide()) { folded = !folded; if (folded && box === 'tables') go('result') } else go(box === 'tables' ? 'result' : 'tables')
          return
        }
        if (box === 'tables') inTables(key)
        else inResult(key)
      }

      const keepSortedColumn = () => {
        const tab = session.tab()
        if (sorting && tab?.id === sorting.id && !tab.busy && (tab.error || tab.result !== sorting.was)) {
          const { col } = sorting
          sorting = null
          if (tab.result) { session.setCell({ row: 0, col }); return }
        }
        show()
      }
      const drop = session.subscribe(keepSortedColumn)
      const leave = session.boot()
      show()
      return {
        key(k) { press(k); show() },
        paste(text) {
          const clean = text.replace(/\r\n?/g, '\n').replace(/\t/g, '  ')
          if (layer?.kind === 'search') layer = { kind: 'search', words: layer.words + oneLine(clean), at: 0 }
          else if (filtering) session.setFilter((session.tab()?.filter ?? '') + oneLine(clean))
          else if (box === 'query') { layer = null; type(clean) }
          show()
        },
        click(col, row) {
          const hit = hits.findLast((h) => row >= h.y && row < h.y + h.h && col >= h.x && col < h.x + h.w)
          if (hit) { hit.run(col - hit.x); show() }
        },
        resize(c, r) { W = c; H = r; show() },
        stop() { over = true; drop(); leave() },
      }
    },
  }
}
