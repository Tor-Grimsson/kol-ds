export const RAMPS = {
  classic: ' .:-=+*#%@',
  blocks: ' ░▒▓█',
  dense: " .'`^\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$",
  dots: ' ·•●',
}

const canvas = typeof document !== 'undefined' ? document.createElement('canvas') : null
const ctx = canvas?.getContext('2d', { willReadFrequently: true })

export function toAscii(source, cols = 80, ramp = RAMPS.classic, invert = false, levels = true) {
  const w = source.videoWidth || source.naturalWidth || source.width
  const h = source.videoHeight || source.naturalHeight || source.height
  if (!w || !h || !ctx) return ''
  const rows = Math.max(1, Math.round((cols * h) / w / 2))
  canvas.width = cols
  canvas.height = rows
  ctx.drawImage(source, 0, 0, cols, rows)
  let data
  try { data = ctx.getImageData(0, 0, cols, rows).data } catch { return '' }
  const n = ramp.length - 1
  const lum = new Float32Array(cols * rows)
  let lo = 1, hi = 0
  for (let k = 0; k < lum.length; k++) {
    const i = k * 4
    const l = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255
    lum[k] = l
    if (l < lo) lo = l
    if (l > hi) hi = l
  }
  const span = levels && hi - lo > 0.04 ? hi - lo : 0
  let out = ''
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let l = lum[y * cols + x]
      if (span) l = (l - lo) / span
      if (invert) l = 1 - l
      out += ramp[Math.round(l * n)]
    }
    out += '\n'
  }
  return out
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
