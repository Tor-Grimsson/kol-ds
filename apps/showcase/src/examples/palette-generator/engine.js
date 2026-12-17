import { useState } from 'react'
import { HARMONIES, hexToHsl, hslToHex, rgbToHex } from '@kolkrabbi/kol-component'

const ROLES = ['bg', 'fg', 'accent', 'dim', 'warm']
const RELATIONS = [...HARMONIES.map((h) => ({ id: h.id, label: h.label })), { id: 'monochromatic', label: 'Monochromatic' }]
const LIGHTNESS = [18, 88, 55, 38, 68, 28, 78, 48]

const mulberry32 = (seed) => () => {
  let t = (seed += 0x6d2b79f5)
  t = Math.imul(t ^ (t >>> 15), t | 1)
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const randomSeed = () => Math.floor(Math.random() * 2 ** 31)

function oklchToHex(L, C, h) {
  const a = C * Math.cos((h * Math.PI) / 180), b = C * Math.sin((h * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const gam = (c) => 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)
  return rgbToHex(gam(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), gam(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), gam(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s))
}

function generatePalette(rng, { base, relation, count }) {
  const { h, s } = hexToHsl(base)
  const offsets = HARMONIES.find((x) => x.id === relation)?.roleOffsets ?? [0]
  return Array.from({ length: count }, (_, i) => hslToHex(h + offsets[i % offsets.length], Math.min(90, s * (0.6 + 0.5 * rng())), LIGHTNESS[i] + (rng() - 0.5) * 8).toLowerCase())
}

function assignRoles(colors) {
  const all = colors.map((hex) => ({ hex, ...hexToHsl(hex) }))
  const byL = [...all].sort((a, b) => a.l - b.l)
  const bg = byL[0], fg = byL[byL.length - 1]
  const rest = all.filter((c) => c !== bg && c !== fg).sort((a, b) => b.s - a.s)
  const pick = (c) => (c ?? rest[0] ?? fg).hex.toLowerCase()
  return { bg: bg.hex.toLowerCase(), fg: fg.hex.toLowerCase(), accent: pick(rest[0]), dim: pick(rest[rest.length - 1]), warm: pick(rest[1]) }
}

function contrast(a, b) {
  const lum = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0)
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** A small palette engine for the examples, in the shape PaletteBody reads. A real host hands in its own. */
export function usePaletteEngine() {
  const [library, setLibrary] = useState([
    { id: 'dusk', name: 'Dusk', colors: ['#121215', '#F4F1EA', '#AD5038', '#3A4A3F', '#D9C7A7'] },
    { id: 'harbour', name: 'Harbour', colors: ['#1F3A5F', '#F5F5F0', '#49A0A2', '#2B2F36', '#F2C14E'] },
  ])
  return {
    ROLES, RELATIONS, generatePalette, assignRoles, contrast, oklchToHex, mulberry32, randomSeed,
    allPalettes: (lib) => lib,
    resolvePalette: () => ({}),
    findLayerDeep: () => null,
    loopById: () => null,
    layers: [], selectedId: null, updateLayer: () => {}, setColorAt: () => {},
    library,
    addItem: (kind, item) => setLibrary((l) => [...l, { id: `saved-${l.length}`, ...item }]),
  }
}
