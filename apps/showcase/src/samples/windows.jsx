import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'

/** What an app hands the windows: made-up engines, small enough to read. Nothing is written to disk. */

/** A button that opens a window. `children` gets the close. */
export function Opens({ label, children }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="md" variant="primary" onClick={() => setOpen(true)}>{label}</Button>
      {open && children(() => setOpen(false))}
    </>
  )
}

export function mulberry32(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function oklchToHex(l, c, h) {
  const a = c * Math.cos((h * Math.PI) / 180), b = c * Math.sin((h * Math.PI) / 180)
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3, M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3, S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  const rgb = [4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S]
  const byte = (v) => Math.round(255 * Math.min(1, Math.max(0, v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055))).toString(16).padStart(2, '0')
  return `#${rgb.map(byte).join('')}`
}

const light = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0)
const TURN = { analogous: 24, complementary: 180, triadic: 120 }
const LIGHTS = [0.16, 0.96, 0.42, 0.78, 0.3, 0.88, 0.55]

export const colorEngine = {
  layers: [], selectedId: null, library: {}, ROLES: ['bg', 'fg', 'accent', 'dim', 'warm'],
  RELATIONS: [{ id: 'analogous', label: 'Analogous' }, { id: 'complementary', label: 'Complementary' }, { id: 'triadic', label: 'Triadic' }],
  mulberry32, oklchToHex,
  randomSeed: () => 7,
  generatePalette: (random, { base, relation, count }) => {
    const hue = parseInt(base.slice(1), 16) % 360
    return [base, ...LIGHTS.slice(0, count - 1).map((l, i) => oklchToHex(l, 0.04 + random() * 0.06, hue + TURN[relation] * (i % 3)))]
  },
  assignRoles: (colors) => {
    const byLight = [...colors].sort((a, b) => light(a) - light(b))
    const rest = byLight.slice(1, -1).filter((c) => c !== colors[0])
    return { bg: byLight[0], fg: byLight.at(-1), accent: colors[0], dim: rest[0] ?? colors[0], warm: rest.at(-1) ?? colors[0] }
  },
  contrast: (a, b) => { const [low, high] = [light(a), light(b)].sort((x, y) => x - y); return (high + 0.05) / (low + 0.05) },
  allPalettes: () => [{ id: 'harbour', name: 'Harbour', colors: ['#1f3a5f', '#f2c14e', '#f7f3e8', '#0b1522', '#7da0c4'] }],
  addItem: () => {}, updateLayer: () => {}, setColorAt: () => {}, findLayerDeep: () => null, loopById: () => null, resolvePalette: () => ({}),
}

const wave = {
  id: 'wave', label: 'Wave loop', duration: 3, about: 'Bars that swell and settle once a loop.', lineSwell: { kind: 'loop' },
  params: [
    { key: 'bars', label: 'Bars', type: 'range', min: 8, max: 64, step: 1, default: 36, section: 'Lines' },
    { key: 'swell', label: 'Swell', type: 'range', min: 0, max: 1, step: 0.01, default: 0.6, section: 'Lines' },
    { key: 'ink', label: 'Ink', type: 'color', default: '#111111', section: 'Color' },
    { key: 'ground', label: 'Ground', type: 'color', default: '#f4f4f4', section: 'Color' },
  ],
  draw: (ctx, u, w, h, p) => {
    ctx.fillStyle = p.ground
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = p.ink
    for (let i = 0; i < p.bars; i++) {
      const x = i / p.bars, tall = h * (0.12 + p.swell * 0.4 * (1 + Math.sin(2 * Math.PI * (x + u))) / 2)
      ctx.fillRect(w * (0.15 + x * 0.7), (h - tall) / 2, (w * 0.35) / p.bars, tall)
    }
  },
}
export const loops = {
  loopById: () => wave,
  presetsInGroup: () => [{ id: 'calm', label: 'Calm', loop: 'wave', params: { swell: 0.3 } }, { id: 'storm', label: 'Storm', loop: 'wave', params: { swell: 1 } }],
  presetParams: (p) => p.params,
  presetLayerPatch: () => ({}),
}

const RATIOS = { '1:1': [1080, 1080], '4:5': [1080, 1350], '16:9': [1920, 1080] }
export const frameEngine = {
  RATIOS,
  FRAME_START: { ratio: '1:1', fit: 0.7, foreground: '#1e1e1e', surface: '#fafafa', transparent: false },
  FRAME_SPEC: { sections: [
    { title: 'Frame', controls: [{ name: 'ratio', editor: 'enum', options: Object.keys(RATIOS) }, { name: 'fit', editor: 'range', min: 0.2, max: 1, step: 0.01 }] },
    { title: 'Color', controls: [{ name: 'foreground', editor: 'color' }, { name: 'surface', editor: 'color' }, { name: 'transparent', editor: 'boolean' }] },
  ] },
  frameSvg: (form, o) => {
    const [w, h] = RATIOS[o.ratio], side = Math.min(w, h) * o.fit
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${o.transparent ? '' : `<rect width="${w}" height="${h}" fill="${o.surface}"/>`}<path transform="translate(${(w - side) / 2} ${(h - side) / 2}) scale(${side / 100})" d="${form.d}" fill="${o.foreground}"/></svg>`
  },
  framePng: async (svg) => new Blob([svg]),
}
export const diamond = { d: 'M50 5L95 50L50 95L5 50Z' }

export const clipFrame = ({ w, h, ink, ground }) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${ground}"/><circle cx="${w / 2}" cy="${h / 2}" r="${h / 4}" fill="${ink}"/></svg>`)}`

export const dotSteps = [{ key: 'field', label: 'Field' }, { key: 'dots', label: 'Dots' }]
export const dotGroups = {
  field: [{ title: 'Lights', note: 'Points of light', controls: [{ id: 'lights', name: 'Lights', type: 'lights', bind: 'lights' }] }],
  dots: [{ title: 'Dots', note: 'How many, and how big', controls: [
    { id: 'count', name: 'Count', type: 'slider', bind: 'count', min: 200, max: 3000, step: 100 },
    { id: 'dot', name: 'Size', type: 'slider', bind: 'dot', min: 0.5, max: 4, step: 0.5 },
  ] }],
}
export const dotStart = { count: 1800, dot: 1.5, lights: [{ x: 0.32, y: 0.38, radius: 0.28, intensity: 1 }, { x: 0.7, y: 0.64, radius: 0.24, intensity: 1 }] }

/** Dots that gather round each light. */
export function Dots({ count, dot, lights }) {
  const random = mulberry32(3)
  const marks = Array.from({ length: lights.length ? count : 0 }, (_, i) => {
    const l = lights[i % lights.length], turn = random() * 2 * Math.PI, out = random() * l.radius
    return [(l.x + Math.cos(turn) * out) * 512, (l.y + Math.sin(turn) * out) * 512]
  })
  return (
    <svg viewBox="0 0 512 512" className="size-full" fill="currentColor">
      {marks.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={dot} />)}
    </svg>
  )
}
