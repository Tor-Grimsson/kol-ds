import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useChartLabel from '../shared/useChartLabel.jsx'
import useChartEntry from '../shared/useChartEntry.js'
import Legend from './Legend.jsx'

const MAX_WIDTH = 1200
const AXIS = 28
const EDGE = 12
const DOT = 6
const NAME_AT = 14
const CAP = 5
const LETTER = 8
const CLEAR = 4
const KEPT = 3
const RING = 'fill-none stroke-(--kol-focus-ring) [stroke-width:var(--kol-focus-w,2px)] opacity-0 group-focus-visible:opacity-100'
const number = new Intl.NumberFormat('en-GB', { useGrouping: false })
const dayName = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' })
const monthName = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' })
const timeOf = (date) => (date instanceof Date ? date.getTime() : Date.parse(date))

function layOut(chains) {
  const nodes = new Map()
  const links = new Map()
  for (const { chain = [], note } of chains) {
    chain.forEach(({ id, date }, i) => {
      const time = timeOf(date)
      const node = nodes.get(id) ?? { id, time, notes: new Set(), next: new Set(), parents: 0 }
      if (!(node.time <= time)) node.time = time
      if (note) node.notes.add(note)
      nodes.set(id, node)
      const before = chain[i - 1]?.id
      if (!before || before === id) return
      const key = `${before}>${id}`
      const link = links.get(key) ?? { key, from: before, to: id, notes: new Set() }
      if (note) link.notes.add(note)
      links.set(key, link)
    })
  }
  for (const { from, to } of links.values()) {
    nodes.get(from).next.add(to)
    nodes.get(to).parents += 1
  }
  const byDate = (a, b) => a.time - b.time || a.id.localeCompare(b.id)
  const order = []
  const seen = new Set()
  const visit = (node) => {
    if (seen.has(node.id)) return
    seen.add(node.id)
    order.push(node)
    ;[...node.next].map((id) => nodes.get(id)).sort(byDate).forEach(visit)
  }
  const sorted = [...nodes.values()].filter((n) => Number.isFinite(n.time)).sort(byDate)
  sorted.filter((n) => !n.parents).forEach(visit)
  sorted.forEach(visit)
  return { order: order.filter((n) => Number.isFinite(n.time)), links: [...links.values()] }
}

function bend(a, b) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const r = Math.min(Math.abs(dx), Math.abs(dy), 24)
  return `M${a.x} ${a.y}V${b.y - Math.sign(dy) * r}Q${a.x} ${b.y} ${a.x + Math.sign(dx) * r} ${b.y}H${b.x}`
}

function monthsBetween(from, to) {
  const out = []
  const d = new Date(from)
  let time = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)
  while (time <= to) {
    if (time >= from) out.push(time)
    const at = new Date(time)
    time = Date.UTC(at.getUTCFullYear(), at.getUTCMonth() + 1, 1)
  }
  return out
}

function axisOf(order, widths, width, start, end) {
  const longest = Math.max(0, ...order.map((n) => widths.get(n.id) ?? n.id.length * LETTER))
  const right = width - Math.min(NAME_AT + longest, width * 0.4)
  const xOf = (time) => EDGE + ((Math.min(Math.max(time, start), end) - start) / (end - start)) * (right - EDGE)
  return { right, xOf }
}

function fitNames(order, ends, widths, width, xOf, measure) {
  const spots = new Map(order.map((n) => [n.id, xOf(n.time)]))
  const cut = (id, room) => {
    if (widths.get(id) <= room) return { text: id, width: widths.get(id), letters: id.length }
    let low = 0
    let high = id.length - 1
    while (low < high) {
      const mid = Math.ceil((low + high) / 2)
      if (measure(`${id.slice(0, mid)}…`) <= room) low = mid
      else high = mid - 1
    }
    const text = `${id.slice(0, Math.max(1, low))}…`
    return { text, width: measure(text), letters: low }
  }
  const fit = (dots) => new Map(order.map((n) => {
    const x = spots.get(n.id)
    let at = x + NAME_AT
    let name = cut(n.id, width - at)
    for (const dot of (dots.get(n.id) ?? []).filter((d) => d > x).sort((a, b) => a - b)) {
      if (dot + DOT / 2 < at) continue
      const before = cut(n.id, dot - DOT / 2 - CLEAR - at)
      if (before.letters >= Math.min(KEPT, n.id.length)) {
        name = before
        break
      }
      at = dot + DOT / 2 + NAME_AT - DOT
      name = cut(n.id, width - at)
    }
    return [n.id, { ...name, at }]
  }))
  let names = fit(new Map())
  for (let pass = 0; pass <= order.length; pass += 1) {
    const dots = new Map()
    for (const e of ends) {
      const time = timeOf(e.date)
      const from = names.get(e.id)
      if (!from || !spots.has(e.into) || e.into === e.id || !Number.isFinite(time)) continue
      if (xOf(time) < from.at + from.width + 8 + CAP) continue
      dots.set(e.into, [...(dots.get(e.into) ?? []), xOf(time)])
    }
    const next = fit(dots)
    const same = order.every((n) => next.get(n.id).text === names.get(n.id).text && next.get(n.id).at === names.get(n.id).at)
    names = next
    if (same) break
  }
  return names
}

function useBoxWidth(max) {
  const ref = useRef(null)
  const [width, setWidth] = useState(max)
  useEffect(() => {
    const watch = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width)
      if (w) setWidth(Math.min(w, max))
    })
    watch.observe(ref.current)
    return () => watch.disconnect()
  }, [max])
  return [ref, width]
}

/**
 * LineageChart: Things over time and the lines between them.
 *
 * A dot where a node first appears, its name to the right, and a link to each node that grew out of it. A node that
 * ended runs out to its end date: to a bar, or into the row of the node that took it. A name is cut where it would
 * reach the edge or the next dot on its row, by its measured width; where no room is left before that dot, the
 * name starts after it.
 *
 * @param {Array}       chains      `[{ chain: [{ id, date }], note }]`, each a line through nodes, oldest first
 * @param {Array}       [ends]      `[{ id, date, into, label }]`, the nodes that ended and what took them
 * @param {Function}    [colorOf]   `(id) => string`, a dot's colour
 * @param {Date|string} [from]      where the axis starts; the first date in the data without it
 * @param {Date|string} [to]        where the axis ends; the last date in the data without it
 * @param {Array}       [legend]    `Legend`'s items, drawn above the chart
 * @param {Function}    [onPick]    `(id) => void`; a node's dot and name are one button
 * @param {boolean}     [play]      run the entry once
 * @param {boolean}     [hidden]    hold at nothing before it plays
 */
export default function LineageChart({ chains = [], ends = [], colorOf, from, to, legend, onPick, play = false, hidden = false }) {
  const { markProps, chartLabel } = useChartLabel()
  const entry = useChartEntry(play, hidden)
  const [ref, width] = useBoxWidth(MAX_WIDTH)
  const ruler = useRef(null)
  const [fonts, setFonts] = useState(0)
  const [fit, setFit] = useState({ key: '', widths: new Map(), names: new Map() })

  const { order, links } = layOut(chains)
  const times = [...order.map((n) => n.time), ...ends.map((e) => timeOf(e.date)).filter(Number.isFinite)]
  const start = from != null ? timeOf(from) : Math.min(...times, Date.now())
  const end = Math.max(to != null ? timeOf(to) : Math.max(...times, start), start + 1)
  const rowHeight = order.length > 30 ? 26 : 34
  const height = AXIS + Math.max(1, order.length) * rowHeight

  const key = [width, start, end, fonts, order.map((n) => `${n.id}@${n.time}`).join('|'), ends.map((e) => `${e.id}>${e.into ?? ''}@${e.date}`).join('|')].join('/')
  useLayoutEffect(() => {
    const text = ruler.current
    if (!text) return
    const measure = (string) => {
      text.textContent = string
      return text.getComputedTextLength()
    }
    const widths = new Map(order.map((n) => [n.id, measure(n.id)]))
    const { xOf } = axisOf(order, widths, width, start, end)
    const names = fitNames(order, ends, widths, width, xOf, measure)
    text.textContent = ''
    setFit({ key, widths, names })
  }, [key])
  useEffect(() => {
    let here = true
    document.fonts?.ready.then(() => here && setFonts((n) => n + 1))
    return () => { here = false }
  }, [])

  const { right, xOf } = axisOf(order, fit.widths, width, start, end)
  const spots = new Map(order.map((n, i) => [n.id, { x: xOf(n.time), y: AXIS + (i + 0.5) * rowHeight }]))
  const nameOf = (id) => fit.names.get(id) ?? { text: id, width: id.length * LETTER, at: (spots.get(id)?.x ?? 0) + NAME_AT }

  const months = monthsBetween(start, end)
  const every = Math.max(1, Math.ceil((36 * months.length) / (right - EDGE)))
  const lastYear = new Date(end).getUTCFullYear()
  const oneYear = new Date(start).getUTCFullYear() === lastYear
  const when = (time) => {
    const year = new Date(time).getUTCFullYear()
    return year === lastYear ? dayName.format(time) : `${dayName.format(time)} ${number.format(year)}`
  }

  const ended = ends.map(({ id, date, into, label }) => {
    const at = spots.get(id)
    const time = timeOf(date)
    if (!at || !Number.isFinite(time)) return null
    const x = xOf(time)
    const x0 = nameOf(id).at + nameOf(id).width + 8
    if (x < x0 + CAP) return null
    const taker = spots.get(into)
    return { id, x, x0, y: at.y, into: taker && taker.y !== at.y ? { ...taker, id: into } : null, label: label ?? [id, into, when(time)].filter(Boolean).join(', ') }
  }).filter(Boolean)
  const takers = new Map()
  for (const { into, x } of ended) {
    if (!into) continue
    const x0 = nameOf(into.id).at + nameOf(into.id).width + 8
    if (x > x0) takers.set(into.id, { x0, y: into.y, x: Math.max(x, takers.get(into.id)?.x ?? 0) })
  }

  const line = 'fill-none stroke-current stroke-[1.5] text-fg-32 group-hover:text-fg-80'
  return (
    <div className={`flex min-w-0 flex-col gap-4 ${entry.uncover}`.trim()} {...entry.attr}>
      {legend && <Legend variant="dots" items={legend} className="kol-dash-text text-fg-64" />}
      <svg ref={ref} viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full">
        <text ref={ruler} aria-hidden="true" visibility="hidden" className="kol-dash-text" />
        {months.map((time, i) => {
          const at = new Date(time)
          return (
            <g key={time}>
              <line x1={xOf(time)} x2={xOf(time)} y1={AXIS - 6} y2={height} className="stroke-current text-fg-08" />
              {i % every === 0 && (
                <text x={xOf(time)} y={10} textAnchor={i ? 'middle' : 'start'} dominantBaseline="central" className="kol-dash-text fill-current text-fg-64">
                  {!oneYear && at.getUTCMonth() === 0 ? number.format(at.getUTCFullYear()) : monthName.format(time)}
                </text>
              )}
            </g>
          )
        })}
        {links.map((link) => {
          const a = spots.get(link.from)
          const b = spots.get(link.to)
          if (!a || !b) return null
          const d = bend(a, b)
          return (
            <g key={link.key} className="group" {...markProps([...link.notes].join(', ') || `${link.from}, ${link.to}`)}>
              <path d={d} className={line} />
              <path d={d} pointerEvents="stroke" className="fill-none stroke-none stroke-12" />
            </g>
          )
        })}
        {[...takers].map(([id, t]) => (
          <path key={`taker-${id}`} d={`M${t.x0} ${t.y}H${t.x}`} className="fill-none stroke-current stroke-[1.5] text-fg-32" />
        ))}
        {ended.map((e) => {
          const turn = e.into ? Math.sign(e.into.y - e.y) * Math.min(Math.abs(e.into.y - e.y), 12) : 0
          const d = e.into
            ? `M${e.x0} ${e.y}H${e.x - Math.abs(turn)}Q${e.x} ${e.y} ${e.x} ${e.y + turn}V${e.into.y}`
            : `M${e.x0} ${e.y}H${e.x}M${e.x} ${e.y - CAP}V${e.y + CAP}`
          return (
            <g key={`end-${e.id}`} className="group" {...markProps(e.label)}>
              <path d={d} className={line} />
              {e.into && <circle cx={e.x} cy={e.into.y} r={DOT / 2} className="fill-current text-fg-32 group-hover:text-fg-80" />}
              <path d={d} pointerEvents="stroke" className="fill-none stroke-none stroke-12" />
            </g>
          )
        })}
        {order.map((node) => {
          const { x, y } = spots.get(node.id)
          const name = nameOf(node.id)
          const label = [node.id, when(node.time), ...node.notes].join(', ')
          const area = { x: x - 10, y: y - 12, width: Math.min(width - x + 9, name.at - x + 14 + name.width), height: 24 }
          const press = onPick && {
            role: 'button',
            tabIndex: 0,
            'aria-label': label,
            onClick: () => onPick(node.id),
            onKeyDown: (e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return
              e.preventDefault()
              e.stopPropagation()
              onPick(node.id)
            },
          }
          return (
            <g key={node.id} className={`group outline-none ${onPick ? 'cursor-pointer' : ''}`.trim()} {...press} {...markProps(label)}>
              <rect {...area} pointerEvents="all" className="fill-none" />
              <circle cx={x} cy={y} r={DOT} style={{ fill: colorOf ? colorOf(node.id) : 'var(--kol-oq-48)' }} />
              <text x={name.at} y={y} dominantBaseline="central" className="kol-dash-text fill-current text-fg-80 group-hover:text-fg-96">
                {name.text}
              </text>
              {onPick && <rect {...area} className={RING} />}
            </g>
          )
        })}
      </svg>
      {chartLabel}
    </div>
  )
}
