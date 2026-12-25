export const SHAPE = { '█': 'solid', '▀': 'top', '▄': 'bottom' }
const FILL = /[▀▄▌▐░▒▓■]/
const OUTLINE = /[╗╔═║╚╝╠╣╦╩╬┌┐└┘─│]/
/** Split a line into runs of one kind, so each run takes its colour. */
export function bannerRuns(line) {
  const runs = []
  for (const ch of line) {
    const kind = SHAPE[ch] ?? (FILL.test(ch) ? 'fill' : OUTLINE.test(ch) ? 'outline' : 'space')
    const last = runs[runs.length - 1]
    if (last?.kind === kind) last.text += ch; else runs.push({ kind, text: ch })
  }
  return runs
}

const BITS = { '█': [1, 1], '▀': [1, 0], '▄': [0, 1] }
const CHAR = (t, b) => (t && b ? '█' : t ? '▀' : b ? '▄' : ' ')
/**
 * The banner's cells with a shadow behind the letters, in the dim ink. `drop`: the letters' own shape one column right
 * and one pixel down (half a row), solid. `hatch`: the letters' shape one column right and one row down, drawn in
 * diagonal lines. `shade`: a ░ one column right and one row down. `none`: the cells with no shadow. Cells that are not blocks
 * (figlet's own outlines) stay as they are. Each cell is `{ ch, k, bg }`: k is fill, shadow, outline or space; bg is
 * the shadow showing in the other half of a fill cell.
 */
export function shadowCells(lines, mode = 'drop') {
  const w = Math.max(...lines.map((l) => [...l].length)) + 1
  const grid = [...lines, ''].map((l) => { const a = [...l]; while (a.length < w) a.push(' '); return a })
  const px = (r, c) => { const ch = grid[r]?.[c]; return ch && BITS[ch] ? BITS[ch] : [0, 0] }
  return grid.map((row, r) => row.map((ch, c) => {
    if (!BITS[ch] && ch !== ' ') return { ch, k: OUTLINE.test(ch) ? 'outline' : 'fill' }
    const [ft, fb] = px(r, c)
    if (mode === 'shade') {
      if (ft || fb) return { ch, k: 'fill' }
      const [st, sb] = px(r - 1, c - 1)
      return st || sb ? { ch: '░', k: 'shadow' } : { ch: ' ', k: 'space' }
    }
    const [ut, ub] = px(r - 1, c - 1), [lt] = px(r, c - 1)
    const on = mode !== 'none'
    const st = on && !ft && !!(mode === 'hatch' ? ut : ub), sb = on && !fb && !!(mode === 'hatch' ? ub : lt)
    if (ft || fb) return { ch: CHAR(ft, fb), k: 'fill', bg: (ft ? sb : st) ? 'shadow' : undefined }
    return st || sb ? { ch: CHAR(st, sb), k: 'shadow' } : { ch: ' ', k: 'space' }
  }))
}


const BLANK = /[\s\u2800]/
/**
 * The banner over a picture as one grid of cells, the way a terminal has to draw it: no layers, so the letters and
 * their shadow cut their own shape out of the picture, with `gap` cells of clear space around them. `top` is the row
 * of the picture the banner starts on. Picture cells are `{ ch, k: 'art' }`; each banner cell keeps `row`, its row in
 * the banner, for the stripes.
 */
export function composeUnder(cells, picture, { top = 0.22, gap = 1 } = {}) {
  const art = String(picture).replace(/\s+$/, '').split('\n').map((l) => [...l])
  const bw = Math.max(...cells.map((r) => r.length)), aw = Math.max(...art.map((r) => r.length))
  const W = Math.max(bw, aw), by = Math.round(art.length * top), H = Math.max(art.length, by + cells.length)
  const bx = Math.floor((W - bw) / 2), ax = Math.floor((W - aw) / 2)
  const lit = (r, c) => { const cell = cells[r - by]?.[c - bx]; return cell && cell.k !== 'space' ? cell : null }
  const near = (r, c) => { for (let dr = -gap; dr <= gap; dr++) for (let dc = -gap; dc <= gap; dc++) if (lit(r + dr, c + dc)) return true; return false }
  return Array.from({ length: H }, (_, r) => Array.from({ length: W }, (_, c) => {
    const cell = lit(r, c)
    if (cell) return { ...cell, row: r - by }
    const ch = art[r]?.[c - ax]
    return near(r, c) || !ch || BLANK.test(ch) ? { ch: ' ', k: 'space' } : { ch, k: 'art' }
  }))
}

/** Cells as plain text; `shade` draws shadow cells as ░ (a hatch is a colour effect a text file cannot hold). */
export function cellsText(rows, { shade = '░' } = {}) {
  return rows.map((r) => r.map((c) => (c.k === 'shadow' ? shade : c.ch)).join('').replace(/\s+$/, '')).join('\n')
}

/** Cells as ANSI: letters bold white, the shadow grey, the picture blue. */
export function cellsAnsi(rows, { shade = '░', ink = '1;97', dim = '38;5;242', art = '38;5;33' } = {}) {
  const E = (c) => `\x1b[${c}m`
  return rows.map((r) => {
    let out = '', cur = null
    for (const c of r) {
      const code = c.k === 'fill' ? ink : c.k === 'shadow' || c.k === 'outline' ? dim : c.k === 'art' ? art : null
      if (code !== cur) { out += E(0) + (code ? E(code) : ''); cur = code }
      out += c.k === 'shadow' ? shade : c.ch
    }
    return out.replace(/\s+$/, '') + E(0)
  }).join('\n')
}
