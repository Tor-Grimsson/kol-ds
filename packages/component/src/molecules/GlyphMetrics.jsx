import { useEffect, useState } from 'react'
import ButtonBase from '../atoms/ButtonBase.jsx'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&?!'
const PROBE = 1000
const SIZE = 200
const W = 360

const resolve = (family) => (family.startsWith('var(') ? getComputedStyle(document.documentElement).getPropertyValue(family.slice(4, -1)).trim() : family)

const measure = (spec) => {
  const ctx = document.createElement('canvas').getContext('2d')
  ctx.font = spec
  const up = (c) => Math.round(ctx.measureText(c).actualBoundingBoxAscent)
  const box = ctx.measureText('Hxdp')
  return { ascender: Math.round(box.fontBoundingBoxAscent), capHeight: up('H'), xHeight: up('x'), descender: -Math.round(box.fontBoundingBoxDescent) }
}

/**
 * GlyphMetrics — One glyph on the lines of its font. One glyph drawn large on the lines of its font: ascender, cap height, x-height, baseline and descender.
 *
 * The lines are measured from the font as the browser draws it, in units of a 1000 em. Hover a glyph in the set to see
 * it, press it to keep it.
 *
 * @param {string}          fontFamily               the font to measure
 * @param {'normal'|'italic'} [fontStyle='normal']   its style
 * @param {number}          [fontWeight=400]         its weight
 * @param {string|string[]} [glyphs]                 the set to pick from; unset, A to Z, a to z and the figures
 * @param {string}          [initialGlyph='a']       the glyph shown first
 * @param {string}          [className]              extra classes
 */
export default function GlyphMetrics({ fontFamily, fontStyle = 'normal', fontWeight = 400, glyphs = GLYPHS, initialGlyph = 'a', className = '' }) {
  const [picked, setPicked] = useState(initialGlyph)
  const [hovered, setHovered] = useState(null)
  const [m, setM] = useState(null)
  const shown = hovered ?? picked
  const set = typeof glyphs === 'string' ? [...glyphs] : glyphs

  useEffect(() => {
    let live = true
    const spec = `${fontStyle} ${fontWeight} ${PROBE}px ${resolve(fontFamily)}`
    document.fonts.load(spec).then(() => live && setM(measure(spec)))
    return () => { live = false }
  }, [fontFamily, fontStyle, fontWeight])

  const k = SIZE / PROBE
  const top = 28
  const base = m ? top + m.ascender * k : 0
  const h = m ? base - m.descender * k + 20 : 0
  const lines = m ? [['Ascender', m.ascender], ['Cap height', m.capHeight], ['x-height', m.xHeight], ['Baseline', 0], ['Descender', m.descender]] : []
  const code = shown.codePointAt(0)
  const hex = code.toString(16).toUpperCase().padStart(4, '0')

  return (
    <div className={`flex w-full flex-col gap-6 md:flex-row ${className}`.trim()}>
      <div className="flex min-w-0 flex-col gap-3 md:w-[360px] md:shrink-0">
        <div className="overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
          {m && (
            <svg viewBox={`0 0 ${W} ${h}`} className="block w-full" role="img" aria-label={`${shown} on its font's lines`}>
              {lines.map(([label, v]) => {
                const y = base - v * k
                return (
                  <g key={label}>
                    <line x1="0" x2={W} y1={y} y2={y} stroke="var(--kol-fg-16)" strokeWidth="1" />
                    <text x="12" y={y - 6} className="kol-helper-12" fill="var(--kol-fg-body)">{label}</text>
                    <text x={W - 12} y={y - 6} textAnchor="end" className="kol-helper-12 tabular-nums" fill="var(--kol-fg-body)">{v}</text>
                  </g>
                )
              })}
              <text x={W / 2} y={base} textAnchor="middle" fill="var(--kol-fg-emphasis)" style={{ fontFamily, fontStyle, fontWeight, fontSize: SIZE }}>{shown}</text>
            </svg>
          )}
        </div>
        <dl className="kol-helper-12 m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-meta">
          <dt>Unicode</dt><dd className="m-0 tabular-nums text-body">U+{hex}</dd>
          <dt>Decimal</dt><dd className="m-0 tabular-nums text-body">{code}</dd>
        </dl>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-[repeat(auto-fill,minmax(40px,1fr))] content-start gap-1" onMouseLeave={() => setHovered(null)}>
        {set.map((g) => (
          <ButtonBase key={g} aria-label={g} aria-pressed={g === picked} hover={g !== picked} onClick={() => setPicked(g)} onMouseEnter={() => setHovered(g)} onFocus={() => setHovered(g)} onBlur={() => setHovered(null)}
            className={`flex h-10 items-center justify-center rounded-(--kol-radius-4) text-xl transition-colors duration-150 motion-reduce:transition-none [--kol-press-hover-bg:var(--kol-ui-field-hover)] [--kol-press-focus-offset:0px] ${g === picked ? 'bg-[var(--kol-surface-on-primary)] text-[var(--kol-surface-primary)]' : 'bg-ui-field text-fg-emphasis'}`}
            style={{ fontFamily, fontStyle, fontWeight }}>
            {g}
          </ButtonBase>
        ))}
      </div>
    </div>
  )
}
