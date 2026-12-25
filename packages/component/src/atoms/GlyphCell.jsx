
import { Tooltip } from '../utilities/Popover.jsx'

export const midCut = (s, max) => (s.length <= max ? s : `${s.slice(0, Math.ceil((max - 1) / 2))}…${s.slice(s.length - Math.floor((max - 1) / 2))}`)

export function GlyphArt({ d, advance, params, cap }) {
  const k = cap / params.capHeight
  const h = (params.ascender - params.descender) * k
  const w = Math.max(advance, 1) * k
  return (
    <svg width={w} height={h} viewBox={`0 ${-params.ascender} ${Math.max(advance, 1)} ${params.ascender - params.descender}`} className="block shrink-0 overflow-visible" aria-hidden>
      <path d={d} transform="scale(1 -1)" fill="currentColor" fillRule="nonzero" stroke="none" />
    </svg>
  )
}

export const SELECTED = 'bg-(--kol-fg-24) text-surface-on-primary'

export const LABELS = ['red', 'orange', 'brown', 'yellow', 'light-green', 'green', 'teal', 'blue', 'purple', 'magenta', 'light-gray', 'neutral']
const OWN = { 'light-green': 'var(--kol-palette-green-light)' }
export const labelFill = (k) => OWN[k] ?? `var(--kol-palette-${k})`

/**
 * GlyphCell — One glyph of a font in its grid. Drawn from its outline, with its name under it.
 *
 * @param {Object} tile  the glyph, `{ c, name, d, advance }`: its character, its name, its outline as SVG path data in font units, its width
 * @param {Object} params  the font's lines in font units, `{ ascender, descender, capHeight }`
 * @param {number} cap  the drawn cap height in px; the glyph scales to it
 * @param {number} name  the most letters of the name shown; a longer one is cut in the middle
 * @param {boolean} [selected]  the selected glyph
 * @param {string} [label]  a colour label: red, orange, brown, yellow, light-green, green, teal, blue, purple, magenta, light-gray or neutral
 * @param {string} [className]  on the cell
 */
export default function GlyphCell({ tile, params, cap, name: nameMax, selected, label, className = '', style, ...rest }) {
  return (
    <Tooltip label={tile.name} triggerClassName="relative flex">
    <button type="button" data-glyph-cell={tile.c} data-selected={selected || undefined} data-label={label || undefined} aria-label={tile.name} {...rest}
      style={{ ...(label && !selected && { backgroundColor: labelFill(label) }), ...style }}
      className={`relative flex w-full flex-col items-center justify-end overflow-hidden rounded-(--kol-radius-4) pb-1 text-surface-on-primary outline-none focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-(--kol-focus-ring) ${selected ? SELECTED : label ? '' : 'hover:bg-(--kol-fg-04)'} ${className}`}>
      <span className="flex min-h-0 flex-1 items-center justify-center">
        {tile.d ? <GlyphArt d={tile.d} advance={tile.advance} params={params} cap={cap} /> : <span data-cell-empty />}
      </span>
      <span className="w-full truncate px-0.5 text-center font-sans text-[10px] leading-3 font-normal" data-cell-name>{midCut(tile.name, nameMax)}</span>
    </button>
    </Tooltip>
  )
}
