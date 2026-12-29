const HEAD = 'data:image/svg+xml;base64,'
const TAIL = /\n\n(?:\[drawing-[\w-]+\]: data:image\/svg\+xml;base64,[\w+/=]+\n?)+$/
const DEFINITION = /\[(drawing-[\w-]+)\]: (data:image\/svg\+xml;base64,[\w+/=]+)/g
const PICTURE = /!\[[^\]\n]*\]\[(drawing-[\w-]+)\]/g

const round = (n) => Math.round(n * 10) / 10
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function simplify(points, tolerance) {
  if (points.length < 3) return points
  const keep = new Set([0, points.length - 1])
  const spans = [[0, points.length - 1]]
  while (spans.length) {
    const [i, j] = spans.pop()
    const [ax, ay, ap] = points[i], [bx, by, bp] = points[j]
    const dx = bx - ax, dy = by - ay, length = Math.hypot(dx, dy)
    let far = -1, most = tolerance
    for (let k = i + 1; k < j; k++) {
      const [x, y, p] = points[k]
      const off = length ? Math.abs(dx * (y - ay) - dy * (x - ax)) / length : Math.hypot(x - ax, y - ay)
      const d = Math.max(off, Math.abs(p - (ap + ((bp - ap) * (k - i)) / (j - i))) * 6)
      if (d > most) { most = d; far = k }
    }
    if (far > 0) { keep.add(far); spans.push([i, far], [far, j]) }
  }
  return [...keep].sort((a, b) => a - b).map((i) => points[i])
}

export const strokeOf = (tool, color, size, points) => ({ tool, color, size, points: simplify(points, 0.6).map(([x, y, p]) => [round(x), round(y), Math.round(p * 100) / 100]) })

const handles = (points, i) => {
  const a = points[i], b = points[i + 1], before = points[i - 1] ?? a, after = points[i + 2] ?? b
  return [a[0] + (b[0] - before[0]) / 6, a[1] + (b[1] - before[1]) / 6, b[0] - (after[0] - a[0]) / 6, b[1] - (after[1] - a[1]) / 6]
}
const lineOf = (points) => `M${round(points[0][0])} ${round(points[0][1])}${points.length === 1 ? 'h0.1' : points.slice(1).map((p, i) => `C${[...handles(points, i), p[0], p[1]].map(round).join(' ')}`).join('')}`

function ribbonOf(points, size) {
  const wide = (p) => (size * (0.4 + 1.2 * p)) / 2
  const run = [[...points[0]]]
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i], b = points[i + 1], [cx, cy, ex, ey] = handles(points, i)
    const steps = Math.max(2, Math.min(16, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4)))
    for (let s = 1; s <= steps; s++) {
      const t = s / steps, u = 1 - t
      const at = (k, c, e) => u * u * u * a[k] + 3 * u * u * t * c + 3 * u * t * t * e + t * t * t * b[k]
      run.push([at(0, cx, ex), at(1, cy, ey), a[2] + (b[2] - a[2]) * t])
    }
  }
  const left = [], right = []
  run.forEach((p, i) => {
    const before = run[i - 1] ?? p, after = run[i + 1] ?? p
    const dx = after[0] - before[0], dy = after[1] - before[1], l = Math.hypot(dx, dy) || 1, r = wide(p[2])
    left.push([p[0] - (dy / l) * r, p[1] + (dx / l) * r]); right.push([p[0] + (dy / l) * r, p[1] - (dx / l) * r])
  })
  const to = ([x, y]) => `${round(x)} ${round(y)}`
  const cap = (p, end) => { const r = round(wide(p[2])); return `A${r} ${r} 0 0 0 ${to(end)}` }
  return `M${left.map(to).join('L')}${cap(run.at(-1), right.at(-1))}L${[...right].reverse().map(to).join('L')}${cap(run[0], left[0])}Z`
}

export const COLORS = [['#E5484D', 'Red'], ['#F5A524', 'Yellow'], ['#30A46C', 'Green'], ['#0090FF', 'Blue']]

export function shapeOf({ tool, color: kept, size, points }, ink = 'currentColor') {
  const color = kept === 'ink' ? ink : kept
  const pressed = tool === 'pen' && points.length > 1 && points.some(([, , p]) => Math.abs(p - 0.5) > 0.02)
  return pressed
    ? { d: ribbonOf(points, size), fill: color }
    : { d: lineOf(points), fill: 'none', stroke: color, strokeWidth: size, strokeLinecap: 'round', strokeLinejoin: 'round', ...(tool === 'highlighter' ? { strokeOpacity: 0.4 } : {}) }
}

const NAME = { strokeWidth: 'stroke-width', strokeLinecap: 'stroke-linecap', strokeLinejoin: 'stroke-linejoin', strokeOpacity: 'stroke-opacity' }
export function pictureOf(drawing, ink) {
  const { w, h, strokes } = drawing
  const paths = strokes.map((s) => `<path ${Object.entries(shapeOf(s)).map(([k, v]) => `${NAME[k] ?? k}="${esc(v)}"`).join(' ')}/>`).join('')
  return HEAD + btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-kol-drawing="${esc(JSON.stringify({ w, h, strokes }))}"${ink ? ` color="${esc(ink)}"` : ''}>${ink ? '' : '<style>svg{color:#000}@media (prefers-color-scheme:dark){svg{color:#fff}}</style>'}${paths}</svg>`)
}

export function drawingOf(src) {
  if (!src?.startsWith(HEAD)) return null
  try {
    const kept = new DOMParser().parseFromString(atob(src.slice(HEAD.length)), 'image/svg+xml').documentElement.getAttribute('data-kol-drawing')
    if (!kept) return null
    const { w, h, strokes } = JSON.parse(kept)
    return { w, h, strokes: strokes.map((s) => (COLORS.some(([c]) => c === s.color) ? s : { ...s, color: 'ink' })) }
  } catch { return null }
}

const inks = new Map()
export function inkDrawings(text, ink) {
  return text.replace(/data:image\/svg\+xml;base64,[\w+/=]+/g, (src) => {
    const key = `${ink ?? ''} ${src}`
    if (!inks.has(key)) { const drawing = drawingOf(src); if (inks.size > 200) inks.clear(); inks.set(key, drawing ? pictureOf(drawing, ink) : src) }
    return inks.get(key)
  })
}

const near = (x, y, [ax, ay], [bx, by]) => {
  const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy
  const t = l ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l)) : 0
  return Math.hypot(x - ax - t * dx, y - ay - t * dy)
}
export const touches = ({ points, size }, x, y, reach) => points.some((p, i) => near(x, y, p, points[i + 1] ?? p) <= reach + size / 2)

export const imageOf = (src) => `<img src="${src}" alt="Drawing" data-drawing="" data-place="center" style="display: block; margin: 8px auto; max-width: 100%; height: auto;">`

export function splitDrawings(source) {
  const at = TAIL.exec(source)
  if (!at) return { text: source, tail: '', drawings: {} }
  return { text: source.slice(0, at.index), tail: at[0], drawings: Object.fromEntries([...at[0].matchAll(DEFINITION)].map((m) => [m[1], m[2]])) }
}
export const joinDrawings = (text, drawings) => {
  const kept = Object.entries(drawings)
  return kept.length ? `${text}\n\n${kept.map(([name, src]) => `[${name}]: ${src}`).join('\n')}\n` : text
}
export const usedDrawings = (source) => {
  const { text, tail, drawings } = splitDrawings(source)
  if (!tail) return source
  const used = new Set([...text.matchAll(PICTURE)].map((m) => m[1]))
  return joinDrawings(text, Object.fromEntries(Object.entries(drawings).filter(([name]) => used.has(name))))
}
export const nextDrawing = ({ text, drawings }) => `drawing-${Math.max(0, ...[...text.matchAll(PICTURE)].map((m) => m[1]).concat(Object.keys(drawings)).map((n) => parseInt(n.slice(8), 10) || 0)) + 1}`
export const drawingAt = (text, at) => [...text.matchAll(PICTURE)].find((m) => at >= m.index && at < m.index + m[0].length)

export function drawingsToEmbeds(source) {
  const { text, drawings } = splitDrawings(source)
  return { drawings, source: text.replace(PICTURE, (all, name) => (drawings[name] ? `![[${name}]]` : all)) }
}
export function drawingsToRich(source, toRich) {
  const { text, drawings } = splitDrawings(source)
  return toRich(text).replace(PICTURE, (all, name) => (drawings[name] ? imageOf(drawings[name]) : all))
}
export function drawingsFromRich(md) {
  const drawings = {}
  const text = md.replace(/!\[[^\]\n]*\]\((data:image\/svg\+xml;base64,[\w+/=]+)\)/g, (_, src) => {
    const name = `drawing-${Object.keys(drawings).length + 1}`
    drawings[name] = src
    return `![Drawing][${name}]`
  })
  return joinDrawings(text, drawings)
}

export function hexOfCss(color) {
  const at = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })
  at.fillStyle = color
  at.fillRect(0, 0, 1, 1)
  return `#${[...at.getImageData(0, 0, 1, 1).data].slice(0, 3).map((n) => n.toString(16).padStart(2, '0')).join('')}`.toUpperCase()
}
