const HALF = { '─': 'lr', '│': 'ud', '┌': 'dr', '┐': 'dl', '└': 'ur', '┘': 'ul', '├': 'udr', '┤': 'udl', '┬': 'dlr', '┴': 'ulr', '┼': 'udlr' }
const ROUND = { '╭': [1, 1], '╮': [-1, 1], '╰': [1, -1], '╯': [-1, -1] }
const DOTS = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [0, 3], [1, 3]]
const EIGHTHS = '▁▂▃▄▅▆▇█'
const LEFTS = '▏▎▍▌▋▊▉'

/** Lines, blocks and braille as shapes that fill the cell, so neighbours join; false for a character the font draws. */
function shape(ctx, ch, x, y, w, h, line) {
  const cx = x + Math.floor((w - line) / 2), cy = y + Math.floor((h - line) / 2)
  const arms = HALF[ch]
  if (arms) {
    const l = arms.includes('l') ? x : cx, r = arms.includes('r') ? x + w : cx + line
    ctx.fillRect(l, cy, r - l, line)
    if (arms.includes('u')) ctx.fillRect(cx, y, line, cy - y)
    if (arms.includes('d')) ctx.fillRect(cx, cy + line, line, y + h - cy - line)
    return true
  }
  const turn = ROUND[ch]
  if (turn) {
    const mx = cx + line / 2, my = cy + line / 2, r = Math.min(w, h) / 2
    ctx.lineWidth = line
    ctx.beginPath()
    ctx.moveTo(turn[0] > 0 ? x + w : x, my)
    ctx.arcTo(mx, my, mx, turn[1] > 0 ? y + h : y, r)
    ctx.lineTo(mx, turn[1] > 0 ? y + h : y)
    ctx.stroke()
    return true
  }
  const up = EIGHTHS.indexOf(ch)
  if (up >= 0) { const t = Math.round((h * (up + 1)) / 8); ctx.fillRect(x, y + h - t, w, t); return true }
  if (ch === '▀') { ctx.fillRect(x, y, w, h - Math.round(h / 2)); return true }
  if (ch === '▐') { const t = Math.round(w / 2); ctx.fillRect(x + t, y, w - t, h); return true }
  const left = LEFTS.indexOf(ch)
  if (left >= 0) { ctx.fillRect(x, y, Math.max(1, Math.round((w * (left + 1)) / 8)), h); return true }
  const shade = '░▒▓'.indexOf(ch)
  if (shade >= 0) {
    const alpha = ctx.globalAlpha
    ctx.globalAlpha = alpha * [0.25, 0.5, 0.75][shade]
    ctx.fillRect(x, y, w, h)
    ctx.globalAlpha = alpha
    return true
  }
  const bits = ch.codePointAt(0) - 0x2800
  if (bits >= 0 && bits <= 0xff) {
    const dw = w / 2, dh = h / 4, d = Math.max(1, Math.min(dw, dh) * 0.6)
    DOTS.forEach(([dx, dy], i) => { if (bits & (1 << i)) ctx.fillRect(x + dx * dw + (dw - d) / 2, y + dy * dh + (dh - d) / 2, d, d) })
    return true
  }
  return false
}

/**
 * Draws a parsed frame on a canvas, one cell to a character.
 * @param {CanvasRenderingContext2D} ctx
 * @param {Array<Array<{ch: string, fg: string, bold: boolean, lit: boolean}>>} rows
 * @param {object} o
 * @param {number} o.w  a cell's width in device pixels, whole
 * @param {number} o.h  a cell's height in device pixels, whole
 * @param {number} o.line  a line's thickness in device pixels, whole
 * @param {number} o.size  the letters' size in device pixels
 * @param {string} o.family
 * @param {object} o.ink  colours by name, with `ink` and `ground`
 */
export function paint(ctx, rows, { w, h, line, size, family, ink }) {
  ctx.fillStyle = ink.ground
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'left'
  const fonts = { true: `700 ${size}px ${family}`, false: `400 ${size}px ${family}` }
  ctx.font = fonts.false
  const m = ctx.measureText('Mg')
  const base = Math.round((h + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2)
  rows.forEach((row, r) => row.forEach((cell, c) => {
    const x = c * w, y = r * h
    const colour = ink[cell.fg] ?? ink.ink
    if (cell.lit) { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h) }
    if (!cell.ch || cell.ch === ' ') return
    ctx.fillStyle = ctx.strokeStyle = cell.lit ? ink.ground : colour
    if (shape(ctx, cell.ch, x, y, w, h, line)) return
    ctx.font = fonts[cell.bold]
    ctx.fillText(cell.ch, x, y + base)
  }))
}
