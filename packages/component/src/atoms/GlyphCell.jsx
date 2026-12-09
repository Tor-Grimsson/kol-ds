/* GlyphCell — a font's glyph drawn large with its name under it, as Glyphs' Font view and its edit view's left bar
   draw one. Lifted from kol-fxr src/typelab/views/GlyphCell.jsx (plan-2026-12-08-ds-owns-the-ui 3.2). Sizes are
   Glyphs', measured: `cap` the glyph's cap height in px (the whole em at that scale, the glyph's own advance wide), the
   name 10 in the UI sans, a long name cut in the middle. The selected cell is a filled block; a colour label fills the
   cell. The glyph is filled, never stroked. The path comes from the app's font engine (`tile.d`). */

import { Tooltip } from '../utilities/Popover.jsx'

/* Glyphs cuts a long name in its middle ("Acir...mflex"); `max` characters in all */
export const midCut = (s, max) => (s.length <= max ? s : `${s.slice(0, Math.ceil((max - 1) / 2))}…${s.slice(s.length - Math.floor((max - 1) / 2))}`)

/* the glyph's path at `cap`; `params` the font's metrics { ascender, descender, capHeight } */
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

/* the selected cell: a neutral block, the strongest neutral fill short of the ink (fg 24), the ink full */
export const SELECTED = 'bg-(--kol-fg-24) text-surface-on-primary'

/* the colour labels: Glyphs' 12 in Glyphs' order, each a KOL palette key */
export const LABELS = ['red', 'orange', 'brown', 'yellow', 'light-green', 'green', 'teal', 'blue', 'purple', 'magenta', 'light-gray', 'neutral']
const OWN = { 'light-green': 'var(--kol-palette-green-light)' }
export const labelFill = (k) => OWN[k] ?? `var(--kol-palette-${k})`

/* tile: { c, d, advance, name }; `label` a palette key (the cell's fill); `selected` the filled block */
export default function GlyphCell({ tile, params, cap, name: nameMax, selected, label, className = '', style, ...rest }) {
  return (
    <Tooltip label={tile.name} triggerClassName="relative flex">
    <button type="button" data-glyph-cell={tile.c} data-selected={selected || undefined} data-label={label || undefined} aria-label={tile.name} {...rest}
      style={{ ...(label && !selected && { backgroundColor: labelFill(label) }), ...style }}
      className={`relative flex w-full flex-col items-center justify-end overflow-hidden rounded-(--kol-radius-4) pb-1 text-surface-on-primary outline-none focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-(--kol-focus-ring) ${selected ? SELECTED : label ? '' : 'hover:bg-(--kol-fg-04)'} ${className}`}>
      <span className="flex min-h-0 flex-1 items-center justify-center">
        {/* a glyph with no shape yet leaves its cell empty, as Glyphs does */}
        {tile.d ? <GlyphArt d={tile.d} advance={tile.advance} params={params} cap={cap} /> : <span data-cell-empty />}
      </span>
      <span className="w-full truncate px-0.5 text-center font-sans text-[10px] leading-3 font-normal" data-cell-name>{midCut(tile.name, nameMax)}</span>
    </button>
    </Tooltip>
  )
}
